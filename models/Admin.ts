import mongoose, { Schema, model, models } from "mongoose";

const AdminSchema = new Schema(
    {
        email: {
            type: String,
            unique: true,
            required: [true, "Email is required"],
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            select: false, // Prevents password from being returned in standard queries
        },
        role: {
            type: String,
            default: "admin",
        },
        otp: {
            type: String,
            select: false,
        },
        otpExpiry: {
            type: Date,
            select: false,
        },
    },
    { timestamps: true }
);

const Admin = models.Admin || model("Admin", AdminSchema);

export { AdminSchema };
export default Admin;