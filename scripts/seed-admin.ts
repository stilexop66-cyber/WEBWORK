import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import { AdminSchema } from "../models/Admin";

dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/webworks-studio";
const AdminModel = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);

async function seedAdmin() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB.");

    const email = process.env.ADMIN_EMAIL || "admin@webworks.com";
    const password = process.env.ADMIN_PASSWORD || "admin123";

    const existingAdmin = await AdminModel.findOne({ email });

    if (existingAdmin) {
      console.log(`Admin user ${email} already exists.`);
    } else {
      const passwordHash = await bcrypt.hash(password, 10);
      await AdminModel.create({
        email,
        passwordHash,
      });
      console.log(`Admin user ${email} created successfully.`);
    }

  } catch (error) {
    console.error("Error seeding admin user:", error);
  } finally {
    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
    process.exit(0);
  }
}

seedAdmin();
