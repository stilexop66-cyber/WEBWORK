import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
import dbConnect from "@/lib/db";
import Admin from "@/models/Admin";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
    }

    await dbConnect();

    // 1. Verify Admin Credentials
    let admin = await Admin.findOne({ email }).select("+password");

    const superAdminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_EMAIL;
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

    // 3. Save OTP to Admin Document
    admin.otp = await bcrypt.hash(otp, 10);
    admin.otpExpiry = otpExpiry;
    await admin.save();

    // 4. Send Email via Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_EMAIL,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    const mailOptions = {
      from: `"Webworks Studio Security" <${process.env.SMTP_EMAIL}>`,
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

    await transporter.sendMail(mailOptions);

    return NextResponse.json({ success: true, message: "OTP sent successfully" });

  } catch (error: any) {
    console.error("OTP Generation Error:", error);
    return NextResponse.json({ error: "Failed to send OTP. Check SMTP settings." }, { status: 500 });
  }
}
