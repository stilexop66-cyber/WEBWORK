import { NextRequest, NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";

// ─── Cloudinary Configuration ───────────────────────────────────────────────
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// We accept any image/* type now, but define resume types strictly
const ALLOWED_RESUME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
];

// 5 MB limit for admin, 2 MB for public applicants
const MAX_FILE_SIZE_PUBLIC = 2 * 1024 * 1024;
const MAX_FILE_SIZE_ADMIN  = 5 * 1024 * 1024;

// ─── IP-based rate limiter (max 10 uploads / 10 min per IP) ──────────────────
const uploadRateLimitMap = new Map<string, { count: number; resetAt: number }>();
function isUploadRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = uploadRateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    uploadRateLimitMap.set(ip, { count: 1, resetAt: now + 10 * 60 * 1000 });
    return false;
  }
  if (entry.count >= 10) return true;
  entry.count += 1;
  return false;
}

// ─── Prune expired entries every 30 min ────────────────────────────────────
// Prevents unbounded Map growth in long-running server processes (memory leak fix).
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of uploadRateLimitMap) {
    if (now > entry.resetAt) uploadRateLimitMap.delete(key);
  }
}, 30 * 60 * 1000);

export async function POST(req: NextRequest) {
  try {
    // ── Rate Limiting ──
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isUploadRateLimited(ip)) {
      return NextResponse.json({ error: "Too many uploads. Please wait 10 minutes." }, { status: 429 });
    }

    // ── Auth Check: must be an admin session OR a public apply form ──
    const session = await getServerSession(authOptions);
    const uploadSource = req.headers.get("x-upload-source"); // "apply" for public applicants
    const isAdmin = !!session;
    const isPublicApply = uploadSource === "apply";
    if (!isAdmin && !isPublicApply) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }

    const MAX_FILE_SIZE = isAdmin ? MAX_FILE_SIZE_ADMIN : MAX_FILE_SIZE_PUBLIC;

    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    // ── Validate file present ──
    if (!file) {
      return NextResponse.json({ error: "No file was uploaded." }, { status: 400 });
    }

    // ── Validate file size ──
    if (file.size === 0) {
      return NextResponse.json(
        { error: "Uploaded file is empty (0 bytes). Please select a valid file." },
        { status: 400 }
      );
    }
    if (file.size > MAX_FILE_SIZE) {
      return NextResponse.json(
        { error: `File is too large. Maximum allowed size is ${isAdmin ? "5" : "2"} MB. Your file: ${(file.size / 1024 / 1024).toFixed(2)} MB` },
        { status: 400 }
      );
    }

    // ── Validate MIME type ──
    const isImage = file.type.startsWith("image/");
    const isDocument = ALLOWED_RESUME_TYPES.includes(file.type);

    if (!isImage && !isDocument) {
      return NextResponse.json(
        { error: `File type "${file.type}" is not allowed. Supported: All Images, PDF, DOC, DOCX.` },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const uploadOptions: any = {
      folder: "webworks_studio_uploads",
      resource_type: "auto",
    };

    if (isImage) {
      // Optimize image: max 1920px width, auto quality (good), auto format (WebP/AVIF)
      uploadOptions.transformation = [
        { width: 1920, crop: "limit" },
        { quality: "auto:good", fetch_format: "auto" }
      ];
    }

    // ── Upload to Cloudinary via stream ──
    const uploadResult = await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        uploadOptions,
        (error, result) => {
          if (error) {
            reject(error);
          } else {
            resolve(result);
          }
        }
      );
      
      // End the stream with the file buffer
      uploadStream.end(buffer);
    });

    const result = uploadResult as any;

    return NextResponse.json({
      success: true,
      url: result.secure_url,
      filename: file.name,
      type: isDocument ? "document" : "image",
      size: file.size,
    });
  } catch (error: any) {
    console.error("Cloudinary Upload API error:", error);
    return NextResponse.json(
      { error: "Upload failed: " + (error.message || "Unknown error") },
      { status: 500 }
    );
  }
}
