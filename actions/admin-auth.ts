"use server";

import dbConnect from "../lib/db";
import Admin from "../models/Admin";
import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth/next";
import { authOptions } from "../lib/auth";

async function checkAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new Error("Unauthorized access. Admin session required.");
  }
  return session;
}

export async function createInitialAdmin(formData: FormData) {
  const email = formData.get("email") as string;
  const passwordRaw = formData.get("password") as string;

  if (!email || !passwordRaw) {
    return { error: "Email and password are required" };
  }

  try {
    await checkAuth();
    await dbConnect();

    // Check if an admin already exists to prevent duplicates
    const existingAdmin = await Admin.findOne({ email });
    if (existingAdmin) {
      return { error: "An admin with this email already exists." };
    }

    // Securely hash the password before saving
    const hashedPassword = await bcrypt.hash(passwordRaw, 10);

    await Admin.create({
      email,
      password: hashedPassword,
      role: "admin",
    });

    return { success: "Admin account successfully created. You can now log in." };
  } catch (error) {
    console.error("Error creating admin:", error);
    return { error: "Failed to create admin account." };
  }
}

// Alias for generic admin creation
export const createAdmin = createInitialAdmin;

export async function getAdmins() {
  try {
    await checkAuth();
    await dbConnect();
    const admins = await Admin.find().sort({ createdAt: -1 }).select("-password -otp -otpExpiry");
    return { success: true, admins: JSON.parse(JSON.stringify(admins)) };
  } catch (error) {
    console.error("Error fetching admins:", error);
    return { error: "Failed to fetch admins." };
  }
}

export async function deleteAdmin(id: string) {
  try {
    await checkAuth();
    await dbConnect();
    
    // Prevent deleting the last admin
    const count = await Admin.countDocuments();
    if (count <= 1) {
      return { error: "Cannot delete the last remaining administrator." };
    }

    const adminToDelete = await Admin.findById(id);
    if (!adminToDelete) {
      return { error: "Admin not found." };
    }

    // Protect Super Admin defined in environment variables
    const superAdminEmail = process.env.ADMIN_EMAIL || process.env.SMTP_EMAIL;
    if (superAdminEmail && adminToDelete.email.toLowerCase() === superAdminEmail.toLowerCase()) {
      return { error: "Security Exception: The designated Super Admin cannot be removed." };
    }

    await Admin.findByIdAndDelete(id);
    return { success: true, message: "Admin removed successfully." };
  } catch (error) {
    console.error("Error deleting admin:", error);
    return { error: "Failed to delete admin." };
  }
}