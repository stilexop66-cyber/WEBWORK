import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
      "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

// Global caching for serverless environments
let cached = (global as any).mongoose;

if (!cached) {
  cached = (global as any).mongoose = { conn: null, promise: null };
}

async function dbConnect() {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: true,   // ← Queue requests instead of crashing
      maxPoolSize: 20,        // ← Double the tables
      minPoolSize: 2,         // ← Keep 2 connections always warm
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    cached.promise = mongoose.connect(MONGODB_URI!, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}

export default dbConnect;
export const connectToDatabase = dbConnect;

// ── Eager warmup ─────────────────────────────────────────────────────────────
// Fires once when this module is first imported (server startup / cold start).
// Pre-establishes the connection pool so the FIRST user request is not the one
// paying the Atlas TCP handshake cost (~4 s on a cold instance).
dbConnect().catch((e) =>
  console.warn("[db] Warmup connection failed — will retry on first request:", e)
);