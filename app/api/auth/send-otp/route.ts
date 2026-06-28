import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import dbConnect from "@/lib/db";
import Admin from "@/models/Admin";

// ─── Brute-force Rate Limiter ─────────────────────────────────────────────────
// Protects the OTP endpoint: max 5 OTP requests per IP per 15 minutes.
// Prevents exhaustive search over the 1,000,000-space 6-digit OTP.
const otpRateMap = new Map<string, { count: number; resetAt: number }>();
const OTP_MAX = 5;
const OTP_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function isOtpRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = otpRateMap.get(ip);
  if (!entry || now > entry.resetAt) {
    otpRateMap.set(ip, { count: 1, resetAt: now + OTP_WINDOW_MS });
    return false;
  }
  if (entry.count >= OTP_MAX) return true;
  entry.count += 1;
  return false;
}

export async function POST(req: NextRequest) {
  try {
    // ── Rate Limit Check ──
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isOtpRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many OTP requests. Please wait 15 minutes before trying again." },
        { status: 429 }
      );
    }

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
    }

    await dbConnect();

    // 1. Verify Admin Credentials
    let admin = await Admin.findOne({ email }).select("+password");

    const superAdminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_USER;
    const superAdminPass = process.env.ADMIN_PASSWORD;

    // Dynamic Super Admin Check from .env
    if (superAdminEmail && email.toLowerCase() === superAdminEmail.toLowerCase() && superAdminPass && password === superAdminPass) {
      // If it doesn't exist in DB, create it dynamically
      if (!admin) {
        admin = await Admin.create({ email, password: await bcrypt.hash(password, 10), role: "admin" });
      } else {
        // Sync the DB password to match the new .env password
        admin.password = await bcrypt.hash(password, 10);
      }
    } else {
      // Regular user check
      if (!admin) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }
      const isPasswordMatch = await bcrypt.compare(password, admin.password);
      if (!isPasswordMatch) {
        return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
      }
    }

    // 2. Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit code
    const otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

    // 3. Send Email FIRST — only save OTP to DB if email delivery succeeds.
    // This prevents admin lockout: if SMTP fails, no unusable OTP is stored.
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const mailOptions = {
      from: `"Webworks Studio Security" <${process.env.SMTP_USER}>`,
      to: admin.email,
      subject: "Your Admin Dashboard Login Code",
      html: `
        <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px;">
          <h2 style="color: #000; margin-bottom: 10px;">Login Verification</h2>
          <p style="color: #444; line-height: 1.5;">You are attempting to log into the Webworks Studio Admin Dashboard. Please use the following 6-digit code to complete your login. This code will expire in 10 minutes.</p>
          <div style="background-color: #f4f4f5; padding: 15px; border-radius: 8px; text-align: center; margin: 20px 0;">
            <span style="font-size: 28px; font-weight: bold; letter-spacing: 5px; color: #000;">${otp}</span>
          </div>
          <p style="color: #888; font-size: 12px; margin-top: 20px;">If you did not request this code, please ignore this email and ensure your password is secure.</p>
        </div>
      `,
    };

    // Send email first — if this throws, we do NOT save the OTP to DB
    await transporter.sendMail(mailOptions);

    // 4. Email delivered — now persist the OTP to DB
    admin.otp = await bcrypt.hash(otp, 10);
    admin.otpExpiry = otpExpiry;
    await admin.save();

    return NextResponse.json({ success: true, message: "OTP sent successfully" });

  } catch (error: any) {
    console.error("OTP Generation Error:", error);
    return NextResponse.json({ error: "Failed to send OTP. Check SMTP settings." }, { status: 500 });
  }
}
