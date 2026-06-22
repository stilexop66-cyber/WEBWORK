"use server";

import { getServerSession } from "next-auth/next";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { connectToDatabase } from "../lib/db";
import Job from "../models/Job";
import Project from "../models/Project";
import Candidate from "../models/Candidate";
import { authOptions } from "../lib/auth";
import nodemailer from "nodemailer";
import { render } from "@react-email/components";
import { WebworksApplicationCandidateEmail } from "@/emails/webworks-application-candidate";
// ─── Auth Guard ─────────────────────────────────────────────────────────────
async function checkAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new Error("Unauthorized access. Admin session required.");
  }
  return session;
}

// ── Admin: Dashboard Stats (ultra-fast, counts only) ───────────────────────
/**
 * Single round-trip for all dashboard data.
 * Uses countDocuments() (index-only, no document scan) for stats,
 * and a minimal .select() + .limit(5) for recent candidates.
 * ~10x faster than fetching full documents for getProjects/getJobs/getCandidates.
 */
export async function getDashboardStats() {
  try {
    await checkAuth();
    await connectToDatabase();

    // All 4 queries run in parallel — single network round trip
    const [projectsCount, jobsCount, pendingCount, recentCandidates] = await Promise.all([
      Project.countDocuments(),
      Job.countDocuments(),
      Candidate.countDocuments({ status: "Pending" }),
      Candidate.find()
        .sort({ submittedAt: -1 })
        .limit(5)
        .select("name email status submittedAt jobSnapshot") // only the 5 fields shown in UI
        .lean(),
    ]);

    return {
      success: true,
      projectsCount,
      jobsCount,
      pendingCount,
      recentCandidates: JSON.parse(JSON.stringify(recentCandidates)),
    };
  } catch (error: any) {
    console.error("getDashboardStats error:", error);
    return { success: false, error: error.message || "Failed to load dashboard stats." };
  }
}

// ─── In-Memory Rate Limiter (per IP + email) ─────────────────────────────────
// KEY DESIGN DECISIONS:
// 1. Key is IP+email — shared networks (offices, colleges) don't block each other.
// 2. Count is incremented ONLY on successful submission — failed attempts (validation
//    errors, upload issues, network glitches) do NOT consume the user's quota.
// 3. Max 3 SUCCESSFUL applications per IP+email per hour.
const appRateLimitMap = new Map<string, { count: number; resetAt: number }>();
const APP_RATE_MAX = 3;
const APP_RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function checkAppRateLimit(ip: string, email: string): { limited: boolean; resetAt?: Date } {
  const key = `${ip}:${email.toLowerCase()}`;
  const now = Date.now();
  const entry = appRateLimitMap.get(key);
  if (!entry || now > entry.resetAt) return { limited: false };
  if (entry.count >= APP_RATE_MAX) {
    return { limited: true, resetAt: new Date(entry.resetAt) };
  }
  return { limited: false };
}

function consumeAppRateLimit(ip: string, email: string): void {
  // Called ONLY after a successful DB save — failed attempts don't count.
  const key = `${ip}:${email.toLowerCase()}`;
  const now = Date.now();
  const entry = appRateLimitMap.get(key);
  if (!entry || now > entry.resetAt) {
    appRateLimitMap.set(key, { count: 1, resetAt: now + APP_RATE_WINDOW_MS });
  } else {
    entry.count += 1;
  }
}

// ─── Prune expired rate-limit entries every 30 min ───────────────────────────
// Prevents unbounded Map growth in long-running server processes (memory leak fix).
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of appRateLimitMap) {
    if (now > entry.resetAt) appRateLimitMap.delete(key);
  }
}, 30 * 60 * 1000);


// ─── Types ──────────────────────────────────────────────────────────────────

export type ApplicationPayload = {
  jobId: string;
  name: string;
  email: string;
  phone: string;
  photoUrl?: string;
  resumeUrl: string;
  portfolioUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
  coverLetter?: string;
  expectedSalary?: string;
  noticePeriod?: string;
  yearsOfExperience?: number;
  answers?: { question: string; answer: string }[];
  source?: string;
};

export type CandidateStatus =
  | "Pending"
  | "Reviewing"
  | "Shortlisted"
  | "Interviewed"
  | "Offered"
  | "Accepted"
  | "Rejected"
  | "Withdrawn";

// ─── Public: Submit Application ───────────────────────────────────────────────

/**
 * Called from the public apply form. No auth required.
 * Stores candidate details + snapshot of the job at time of apply.
 */
export async function submitApplication(data: ApplicationPayload) {
  try {
    // ── Step 1: Basic Server-Side Validation FIRST ──
    // Validate before rate-check so honest mistakes don't consume quota.
    if (!data.name?.trim())   return { success: false, error: "Name is required." };
    if (!data.email?.trim() || !/\S+@\S+\.\S+/.test(data.email)) {
      return { success: false, error: "A valid email is required." };
    }
    if (!data.resumeUrl) return { success: false, error: "Resume is required." };

    // ── Step 2: Rate Limit Check (AFTER validation, BEFORE DB) ──
    // Key = IP + email so shared networks (office/college) don't block each other.
    // Count is consumed only on SUCCESS — failed attempts don't waste the quota.
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    const rateCheck = checkAppRateLimit(ip, data.email);
    if (rateCheck.limited) {
      const resetTime = rateCheck.resetAt
        ? rateCheck.resetAt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
        : "1 hour";
      return {
        success: false,
        error: `You have reached the maximum of ${APP_RATE_MAX} applications per hour from this device. You can apply again after ${resetTime}.`,
      };
    }

    await connectToDatabase();

    // ── Step 3: Verify job is still active ──
    const job = await Job.findOne({ _id: data.jobId, active: true });
    if (!job) {
      return { success: false, error: "This position is no longer accepting applications." };
    }

    // ── Step 4: Smart Duplicate Check ──
    // CASE A: Same email already applied AND is active in pipeline → block
    // CASE B: Same email was Rejected or Withdrawn → ALLOW re-application
    //         (e.g. job reopened, or user wants to reapply after rejection)
    // CASE C: Job was deactivated then reactivated (same _id) → same rules apply
    const existing = await Candidate.findOne({
      jobId: data.jobId,
      email: data.email.toLowerCase(),
    });

    if (existing) {
      const canReapply = existing.status === "Rejected" || existing.status === "Withdrawn";

      if (!canReapply) {
        // Still active in pipeline — tell them clearly what's happening
        const statusMessages: Record<string, string> = {
          Pending:     "Your application is under review. We will contact you soon!",
          Reviewing:   "Your application is currently being reviewed by our team.",
          Shortlisted: "Great news — you have already been shortlisted for this role!",
          Interviewed: "You are already in our interview process for this role.",
          Offered:     "An offer has already been extended to you for this position.",
          Accepted:    "You have already accepted an offer for this position.",
        };
        return {
          success: false,
          error: statusMessages[existing.status] || "You have already applied for this position.",
        };
      }

      // Rejected or Withdrawn — allow fresh application by deleting the old one
      // This gives admin a clean slate to review the new submission.
      await Candidate.findByIdAndDelete(existing._id);
    }

    // ── Step 5: Store snapshot + save ──
    // NOTE: Even if two concurrent requests both pass the findOne check above
    // (TOCTOU race), only ONE will succeed at Candidate.create().
    // The unique index on { email, jobId } in MongoDB will cause the second
    // request to throw an E11000 duplicate key error, which is caught below.
    const jobSnapshot = {
      title: job.title,
      slug:  job.slug,
      type:  job.type,
      location: job.location,
    };

    let newCandidate;
    try {
      newCandidate = await Candidate.create({
        jobId: data.jobId,
        jobSnapshot,
        name:              data.name.trim(),
        email:             data.email.toLowerCase().trim(),
        phone:             data.phone,
        photoUrl:          data.photoUrl,
        resumeUrl:         data.resumeUrl,
        portfolioUrl:      data.portfolioUrl,
        linkedinUrl:       data.linkedinUrl,
        githubUrl:         data.githubUrl,
        coverLetter:       data.coverLetter,
        expectedSalary:    data.expectedSalary,
        noticePeriod:      data.noticePeriod,
        yearsOfExperience: data.yearsOfExperience,
        answers:           data.answers || [],
        source:            data.source || "Direct",
        ipAddress:         ip,
        status:            "Pending",
      });
    } catch (createError: any) {
      // E11000 = MongoDB duplicate key — two simultaneous submits for same email+job
      if (createError.code === 11000) {
        return {
          success: false,
          error: "Your application is already being processed. Please wait a moment.",
        };
      }
      throw createError; // Re-throw any other DB errors
    }

    // ── Step 6: Consume rate limit slot ONLY after successful save ──
    consumeAppRateLimit(ip, data.email);

    revalidatePath("/admin/candidates");

    // ── Step 7: Send Confirmation Email to Candidate ──
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT) || 587,
        secure: process.env.SMTP_SECURE === "true",
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const emailHtml = await render(
        <WebworksApplicationCandidateEmail
          candidateName={data.name.trim()}
          jobTitle={job.title}
        />
      );

      // Fire-and-forget — do NOT await so 30 simultaneous applicants
      // don't each hold an open SMTP connection blocking their response.
      transporter.sendMail({
        from: `"Webworks Studio" <${process.env.SMTP_USER}>`,
        to: data.email.toLowerCase().trim(),
        subject: `Application Received: ${job.title} at Webworks Studio`,
        html: emailHtml,
      }).catch((sendErr: any) => {
        console.error("sendMail failed (non-blocking):", sendErr);
      });
    } catch (emailError) {
      console.error("Failed to send candidate email:", emailError);
      // Non-blocking: we still return success to the user even if email fails
    }

    return {
      success: true,
      candidate: JSON.parse(JSON.stringify(newCandidate)),
    };
  } catch (error: any) {
    console.error("submitApplication error:", error);
    return { success: false, error: error.message || "Failed to submit your application. Please try again." };
  }
}

// ─── Admin: Read ─────────────────────────────────────────────────────────────

/**
 * Get all candidates (admin dashboard list).
 * Optionally filter by jobId or status.
 */
export async function getCandidates(
  filters: { jobId?: string; status?: CandidateStatus } = {}
) {
  try {
    await checkAuth();
    await connectToDatabase();

    const query: Record<string, any> = {};
    if (filters.jobId) query.jobId = filters.jobId;
    if (filters.status) query.status = filters.status;

    const candidates = await Candidate.find(query)
      .populate("jobId", "title slug type location")
      .sort({ submittedAt: -1 })
      .lean();

    return {
      success: true,
      candidates: JSON.parse(JSON.stringify(candidates)),
    };
  } catch (error: any) {
    console.error("getCandidates error:", error);
    return { success: false, error: error.message || "Failed to load candidates." };
  }
}

/**
 * Get a single candidate's full profile (admin detail view).
 */
export async function getCandidateById(id: string) {
  try {
    await checkAuth();
    await connectToDatabase();

    const candidate = await Candidate.findById(id)
      .populate("jobId", "title slug type location experienceLevel")
      .lean();

    if (!candidate) {
      return { success: false, error: "Candidate profile not found." };
    }

    return {
      success: true,
      candidate: JSON.parse(JSON.stringify(candidate)),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// ─── Admin: Update ───────────────────────────────────────────────────────────

/**
 * Update the pipeline status of a candidate.
 */
export async function updateCandidateStatus(id: string, status: CandidateStatus) {
  try {
    const session = await checkAuth();
    await connectToDatabase();

    const updated = await Candidate.findByIdAndUpdate(
      id,
      {
        status,
        reviewedBy: (session.user as any)?.email,
        reviewedAt: new Date(),
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return { success: false, error: "Candidate not found." };
    }

    revalidatePath("/admin/candidates");
    revalidatePath(`/admin/candidates/${id}`);

    return {
      success: true,
      candidate: JSON.parse(JSON.stringify(updated)),
    };
  } catch (error: any) {
    console.error("updateCandidateStatus error:", error);
    return { success: false, error: error.message || "Failed to update status." };
  }
}

/**
 * Save admin notes on a candidate (internal, not visible to applicant).
 */
export async function updateCandidateNotes(id: string, adminNotes: string) {
  try {
    await checkAuth();
    await connectToDatabase();

    const updated = await Candidate.findByIdAndUpdate(
      id,
      { adminNotes },
      { new: true }
    );

    if (!updated) return { success: false, error: "Candidate not found." };

    revalidatePath(`/admin/candidates/${id}`);

    return {
      success: true,
      candidate: JSON.parse(JSON.stringify(updated)),
    };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to save notes." };
  }
}

// ─── Admin: Delete ───────────────────────────────────────────────────────────

/**
 * Permanently delete a candidate application.
 */
export async function deleteCandidate(id: string) {
  try {
    await checkAuth();
    await connectToDatabase();

    const deleted = await Candidate.findByIdAndDelete(id);

    if (!deleted) {
      return { success: false, error: "Candidate not found." };
    }

    revalidatePath("/admin/candidates");

    return { success: true, message: "Candidate application removed." };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete candidate." };
  }
}
