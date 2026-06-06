"use server";

import { getServerSession } from "next-auth/next";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { connectToDatabase } from "../lib/db";
import Job from "../models/Job";
import Candidate from "../models/Candidate";
import { authOptions } from "../lib/auth";

// ─── Auth Guard ─────────────────────────────────────────────────────────────
async function checkAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new Error("Unauthorized access. Admin session required.");
  }
  return session;
}

// ─── In-Memory Rate Limiter (per IP) ─────────────────────────────────────────
// Allows max 3 job applications per IP per hour to prevent spam
const appRateLimitMap = new Map<string, { count: number; resetAt: number }>();
const APP_RATE_MAX = 3;
const APP_RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour

function isAppRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = appRateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    appRateLimitMap.set(ip, { count: 1, resetAt: now + APP_RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= APP_RATE_MAX) return true;
  entry.count += 1;
  return false;
}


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
    // ── Rate Limiting ──
    const headersList = await headers();
    const ip = headersList.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (isAppRateLimited(ip)) {
      return {
        success: false,
        error: "Too many applications submitted. Please wait an hour before trying again.",
      };
    }

    // ── Basic Server-Side Validation ──
    if (!data.name?.trim()) return { success: false, error: "Name is required." };
    if (!data.email?.trim() || !/\S+@\S+\.\S+/.test(data.email)) {
      return { success: false, error: "A valid email is required." };
    }
    if (!data.resumeUrl) return { success: false, error: "Resume is required." };

    await connectToDatabase();

    // Verify the job is still active
    const job = await Job.findOne({ _id: data.jobId, active: true });
    if (!job) {
      return { success: false, error: "This position is no longer accepting applications." };
    }

    // Check for duplicate application (same email + same job)
    const duplicate = await Candidate.findOne({
      jobId: data.jobId,
      email: data.email.toLowerCase(),
    });
    if (duplicate) {
      return {
        success: false,
        error: "You have already applied for this position. We will be in touch!",
      };
    }

    // Store a snapshot of the job in case it gets deleted later
    const jobSnapshot = {
      title: job.title,
      slug: job.slug,
      type: job.type,
      location: job.location,
    };

    const newCandidate = await Candidate.create({
      jobId: data.jobId,
      jobSnapshot,
      name: data.name,
      email: data.email.toLowerCase(),
      phone: data.phone,
      photoUrl: data.photoUrl,
      resumeUrl: data.resumeUrl,
      portfolioUrl: data.portfolioUrl,
      linkedinUrl: data.linkedinUrl,
      githubUrl: data.githubUrl,
      coverLetter: data.coverLetter,
      expectedSalary: data.expectedSalary,
      noticePeriod: data.noticePeriod,
      yearsOfExperience: data.yearsOfExperience,
      answers: data.answers || [],
      source: data.source || "Direct",
      status: "Pending",
    });

    revalidatePath("/admin/candidates");

    return {
      success: true,
      candidate: JSON.parse(JSON.stringify(newCandidate)),
    };
  } catch (error: any) {
    console.error("submitApplication error:", error);
    return { success: false, error: error.message || "Failed to submit your application." };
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
