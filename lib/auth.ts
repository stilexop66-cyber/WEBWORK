import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import dbConnect from "./db";
import Admin from "../models/Admin";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        otp: { label: "OTP", type: "text" },
      },
      async authorize(credentials) {
        await dbConnect();

        if (!credentials?.email || !credentials?.password) {
          throw new Error("Missing email or password");
        }

        // Use .select("+password +otp +otpExpiry") because we hid them by default
        const admin = await Admin.findOne({ email: credentials.email }).select(
            "+password +otp +otpExpiry"
        );

        if (!admin) {
          throw new Error("No admin account found with that email");
        }

        const superAdminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_EMAIL;
        const superAdminPass = process.env.ADMIN_PASSWORD;

        let isPasswordMatch = false;

        if (superAdminEmail && credentials.email.toLowerCase() === superAdminEmail.toLowerCase() && superAdminPass && credentials.password === superAdminPass) {
          isPasswordMatch = true;
        } else {
          isPasswordMatch = await bcrypt.compare(credentials.password, admin.password);
        }

        if (!isPasswordMatch) {
          throw new Error("Incorrect password");
        }

        // ─── OTP Verification ───
        if (!credentials.otp) {
          throw new Error("OTP is required");
        }

        if (!admin.otp || !admin.otpExpiry) {
          throw new Error("No OTP requested or OTP expired");
        }

        if (new Date() > admin.otpExpiry) {
          throw new Error("OTP has expired. Please request a new one.");
        }

        const isOtpMatch = await bcrypt.compare(credentials.otp, admin.otp);
        
        if (!isOtpMatch) {
          throw new Error("Invalid OTP");
        }

        // OTP verified successfully, clear it from DB
        admin.otp = undefined;
        admin.otpExpiry = undefined;
        await admin.save();

        // Return the user object to be saved in the JWT session
        return {
          id: admin._id.toString(),
          email: admin.email,
          role: admin.role,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    // Inject the user ID and role into the token
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = (user as any).role;
      }
      return token;
    },
    // Expose the token data to the client-side session
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = token.id;
        (session.user as any).role = token.role;
      }
      return session;
    },
  },
  // Redirect unauthorized users to your custom login page
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};