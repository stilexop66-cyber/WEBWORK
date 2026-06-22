"use server";

import dbConnect from "@/lib/db";
import { Message } from "@/models/Message";
import nodemailer from "nodemailer";
import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { headers } from "next/headers";

// ─── Auth Guard ──────────────────────────────────────────────────────────────
async function checkAuth() {
    const session = await getServerSession(authOptions);
    if (!session) {
        throw new Error("Unauthorized access. Admin session required.");
    }
    return session;
}

// ─── In-Memory Rate Limiter (per IP) ─────────────────────────────────────────
// Allows max 5 contact form submissions per IP per 10 minutes
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes

function isRateLimited(ip: string): boolean {
    const now = Date.now();
    const entry = rateLimitMap.get(ip);

    if (!entry || now > entry.resetAt) {
        rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
        return false;
    }

    if (entry.count >= RATE_LIMIT_MAX) {
        return true;
    }

    entry.count += 1;
    return false;
}

// ─── Prune expired rate-limit entries every 30 min ───────────────────────────
// Prevents unbounded Map growth in long-running server processes (memory leak fix).
setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of rateLimitMap) {
        if (now > entry.resetAt) rateLimitMap.delete(key);
    }
}, 30 * 60 * 1000);

// ─── HTML Escape Utility ─────────────────────────────────────────────────
// Prevents XSS when embedding user-supplied text into email HTML templates.
function escHtml(str: string | undefined): string {
    if (!str) return "";
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// ─── Public: Submit Contact Form ─────────────────────────────────────────────
export async function submitContactForm(payload: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    service: string;
    message: string;
}) {
    try {
        // ── Rate Limiting ──
        const headersList = await headers();
        const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
        if (isRateLimited(ip)) {
            return {
                success: false,
                error: "Too many requests. Please wait a few minutes before trying again.",
            };
        }

        // ── Server-Side Validation ──
        if (!payload.firstName?.trim() || !payload.lastName?.trim()) {
            return { success: false, error: "First and last name are required." };
        }
        if (!payload.email?.trim() || !/\S+@\S+\.\S+/.test(payload.email)) {
            return { success: false, error: "A valid email address is required." };
        }
        if (!payload.message?.trim() || payload.message.trim().length < 10) {
            return { success: false, error: "Please provide a message of at least 10 characters." };
        }
        if (payload.message.length > 5000) {
            return { success: false, error: "Message is too long (max 5000 characters)." };
        }

        await dbConnect();

        // 1. Save to MongoDB Database (Admin Dashboard)
        await Message.create({
            firstName: payload.firstName.trim().slice(0, 100),
            lastName: payload.lastName.trim().slice(0, 100),
            email: payload.email.trim().toLowerCase().slice(0, 254),
            phone: payload.phone?.trim().slice(0, 20),
            service: payload.service?.trim().slice(0, 100),
            message: payload.message.trim().slice(0, 5000),
        });

        // 2. Send Email via SMTP
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || "smtp.gmail.com",
            port: Number(process.env.SMTP_PORT) || 587,
            secure: process.env.SMTP_SECURE === "true" || false,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });

        const mailOptions = {
            from: process.env.SMTP_USER,
            to: process.env.SMTP_TO_EMAIL || "webworksstudio986@gmail.com",
            subject: `New Lead: ${payload.firstName} ${payload.lastName} - ${payload.service || "General Inquiry"}`,
            text: `
You have received a new contact form submission!

Name: ${payload.firstName} ${payload.lastName}
Email: ${payload.email}
Phone: ${payload.phone || 'N/A'}
Service Interested In: ${payload.service || 'N/A'}

Message:
${payload.message}
            `,
            // All user values are HTML-escaped before insertion to prevent XSS
            // in the admin's email client.
            html: `
                <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px;">
                    <h2 style="color: #000; border-bottom: 2px solid #ccff00; padding-bottom: 10px;">New Contact Form Submission</h2>
                    <p><strong>Name:</strong> ${escHtml(payload.firstName)} ${escHtml(payload.lastName)}</p>
                    <p><strong>Email:</strong> <a href="mailto:${escHtml(payload.email)}">${escHtml(payload.email)}</a></p>
                    <p><strong>Phone:</strong> ${escHtml(payload.phone) || 'N/A'}</p>
                    <p><strong>Service Interested In:</strong> ${escHtml(payload.service) || 'N/A'}</p>
                    
                    <h3 style="margin-top: 20px;">Message:</h3>
                    <div style="background: #f9f9f9; padding: 15px; border-left: 4px solid #000; white-space: pre-wrap;">${escHtml(payload.message)}</div>
                </div>
            `,
        };

        // Fire-and-forget — DB save already succeeded; email failure is non-fatal.
        // Wrap in try/catch to silently log if SMTP is misconfigured.
        try {
            if (process.env.SMTP_USER && process.env.SMTP_PASS) {
                transporter.sendMail(mailOptions).catch((emailError: any) => {
                    console.error("Failed to send SMTP email (non-blocking):", emailError);
                });
            } else {
                console.warn("SMTP Credentials missing in .env. Email skipped, but saved to DB.");
            }
        } catch (emailError) {
            console.error("Failed to send SMTP email:", emailError);
        }

        revalidatePath("/admin/messages");
        return { success: true, message: "Your message has been sent successfully!" };
    } catch (error) {
        console.error("Failed to submit contact form:", error);
        return { success: false, error: "Failed to send message. Please try again later." };
    }
}

// ─── Admin: Get All Messages ──────────────────────────────────────────────────
export async function getMessages() {
    try {
        await checkAuth(); // ✅ Auth guard
        await dbConnect();
        const messages = await Message.find().sort({ createdAt: -1 }).lean();
        return {
            success: true,
            messages: messages.map((m: any) => ({
                ...m,
                _id: m._id.toString()
            }))
        };
    } catch (error) {
        console.error("Failed to get messages:", error);
        return { success: false, error: "Failed to load messages." };
    }
}

// ─── Admin: Delete Message ────────────────────────────────────────────────────
export async function deleteMessage(id: string) {
    try {
        await checkAuth(); // ✅ Auth guard

        if (!id || typeof id !== "string") {
            return { success: false, error: "Invalid message ID." };
        }

        await dbConnect();
        await Message.findByIdAndDelete(id);
        revalidatePath("/admin/messages");
        return { success: true };
    } catch (error) {
        console.error("Failed to delete message:", error);
        return { success: false, error: "Failed to delete message." };
    }
}
