"use server";

import { getServerSession } from "next-auth/next";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { connectToDatabase } from "../lib/db";
import Job from "../models/Job";
import Candidate from "../models/Candidate";
import { authOptions } from "../lib/auth";
import mongoose from "mongoose";

// ─── ObjectId Validation Helper ─────────────────────────────────────────────────
// Prevents CastError internals from leaking when garbage IDs are passed.
function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

// ─── Auth Guard ─────────────────────────────────────────────────────────────
async function checkAuth() {
  const session = await getServerSession(authOptions);
  if (!session) {
    throw new Error("Unauthorized access. Admin session required.");
  }
  return session;
}

// ─── Types ──────────────────────────────────────────────────────────────────
export type JobPayload = {
  title: string;
  slug: string;
  department?: string;
  type: "Full-time" | "Part-time" | "Contract" | "Remote" | "Internship";
  experienceLevel?: "Entry" | "Mid" | "Senior" | "Lead" | "Executive";
  location: string;
  salary?: {
    min?: number;
    max?: number;
    currency?: string;
    period?: "hourly" | "monthly" | "yearly";
    disclosed?: boolean;
  };
  deadline?: string;
  startDate?: string;
  overview: string;
  description?: string;
  requirements?: string[];
  responsibilities?: string[];
  benefits?: string[];
  skills?: string[];
  applicationQuestions?: {
    question: string;
    required: boolean;
    type: "text" | "textarea" | "select";
    options?: string[];
  }[];
  active?: boolean;
  featured?: boolean;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };
};

// ─── Field Projection ────────────────────────────────────────────────────────
// Used for list views only. Excludes heavy fields: description, requirements[],
// responsibilities[], benefits[], applicationQuestions[], seo.
const JOB_LIST_PROJECTION =
  "title slug department type experienceLevel location salary deadline startDate active featured skills overview createdAt updatedAt";

// ─── Cached Public Reads ─────────────────────────────────────────────────────
/**
 * Cached list query. Each unique filter combination gets its own cache entry
 * because unstable_cache serialises the function arguments into the key.
 *
 * Cache is invalidated immediately whenever any admin write calls
 * revalidateTag("jobs", "max"). The 1-hour TTL is a background safety net only.
 */
const _getCachedJobs = unstable_cache(
  async (filters: { activeOnly?: boolean; featuredOnly?: boolean }) => {
    await connectToDatabase();

    const query: Record<string, any> = {};
    if (filters.activeOnly) query.active = true;
    if (filters.featuredOnly) query.featured = true;

    const jobs = await Job.find(query)
      .sort({ featured: -1, createdAt: -1 }) // pinned/featured jobs bubble to top
      .select(JOB_LIST_PROJECTION)
      .lean();

    return JSON.parse(JSON.stringify(jobs));
  },
  ["jobs-list"],
  { tags: ["jobs"], revalidate: 3600 }
);

/**
 * Cached slug lookup. Returns the full document (job detail page needs all fields).
 * Cache key is unique per slug.
 */
const _getCachedJobBySlug = unstable_cache(
  async (slug: string) => {
    await connectToDatabase();
    const job = await Job.findOne({ slug }).lean();
    if (!job) return null;
    return JSON.parse(JSON.stringify(job));
  },
  ["job-by-slug"],
  { tags: ["jobs"], revalidate: 3600 }
);

// ─── Public Reads ────────────────────────────────────────────────────────────

/**
 * Get all jobs (admin view) or active/featured ones (public job board).
 *
 * Public callers: pass { activeOnly: true } to get only live postings.
 * Results are served from the Next.js data cache and cost zero DB round-trips
 * between writes. Cache is busted immediately when admin creates/edits/deletes.
 */
export async function getJobs(
  filters: { activeOnly?: boolean; featuredOnly?: boolean } = {}
) {
  try {
    const jobs = await _getCachedJobs(filters);
    return { success: true, jobs };
  } catch (error: any) {
    console.error("getJobs error:", error);
    return { success: false, error: error.message || "Failed to load jobs." };
  }
}

/**
 * Get a single job by its URL slug (public job detail page).
 * Returns the full document including description, requirements, etc.
 */
export async function getJobBySlug(slug: string) {
  try {
    const job = await _getCachedJobBySlug(slug.toLowerCase());
    if (!job) return { success: false, error: "Job posting not found." };
    return { success: true, job };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Get a single job by _id (admin edit view).
 * NOT cached — admins always need the freshest document.
 */
export async function getJobById(id: string) {
  try {
    if (!isValidObjectId(id)) {
      return { success: false, error: "Job posting not found." };
    }
    await connectToDatabase();
    const job = await Job.findById(id).lean();

    if (!job) {
      return { success: false, error: "Job posting not found." };
    }

    return {
      success: true,
      job: JSON.parse(JSON.stringify(job)),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// ─── Admin Writes ────────────────────────────────────────────────────────────
// Every write calls revalidateTag("jobs", "max") to immediately bust all cached reads.

/**
 * Create a new job posting.
 */
export async function createJob(data: JobPayload) {
  try {
    await checkAuth();
    await connectToDatabase();

    const slugLower = data.slug.toLowerCase();
    const existing = await Job.findOne({ slug: slugLower });
    if (existing) {
      return { success: false, error: "A job posting with this slug already exists." };
    }

    const newJob = await Job.create({
      ...data,
      slug: slugLower,
      deadline: data.deadline ? new Date(data.deadline) : undefined,
      requirements: data.requirements || [],
      responsibilities: data.responsibilities || [],
      benefits: data.benefits || [],
      skills: data.skills || [],
      applicationQuestions: data.applicationQuestions || [],
      experienceLevel: data.experienceLevel || "Mid",
      active: data.active ?? true,
      featured: data.featured ?? false,
    });

    revalidatePath("/career");
    revalidatePath(`/career/${slugLower}`);
    revalidatePath("/admin/jobs");
    revalidateTag("jobs", "max");

    return {
      success: true,
      job: JSON.parse(JSON.stringify(newJob)),
    };
  } catch (error: any) {
    console.error("createJob error:", error);
    return { success: false, error: error.message || "Failed to create job posting." };
  }
}

/**
 * Update an existing job by _id.
 */
export async function updateJob(id: string, data: JobPayload) {
  try {
    await checkAuth();
    await connectToDatabase();

    const slugLower = data.slug.toLowerCase();
    const existing = await Job.findOne({ slug: slugLower, _id: { $ne: id } });
    if (existing) {
      return { success: false, error: "A job posting with this slug already exists." };
    }

    const updated = await Job.findByIdAndUpdate(
      id,
      {
        ...data,
        slug: slugLower,
        deadline: data.deadline ? new Date(data.deadline) : undefined,
        requirements: data.requirements || [],
        responsibilities: data.responsibilities || [],
        benefits: data.benefits || [],
        skills: data.skills || [],
        applicationQuestions: data.applicationQuestions || [],
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return { success: false, error: "Job posting not found." };
    }

    revalidatePath("/career");
    revalidatePath(`/career/${slugLower}`);
    revalidatePath("/admin/jobs");
    revalidateTag("jobs", "max");

    return {
      success: true,
      job: JSON.parse(JSON.stringify(updated)),
    };
  } catch (error: any) {
    console.error("updateJob error:", error);
    return { success: false, error: error.message || "Failed to update job posting." };
  }
}

/**
 * Toggle 'active' status of a job (open / close posting instantly).
 */
export async function toggleJobActive(id: string, active: boolean) {
  try {
    await checkAuth();
    await connectToDatabase();

    const updated = await Job.findByIdAndUpdate(id, { active }, { new: true });
    if (!updated) return { success: false, error: "Job not found." };

    revalidatePath("/career");
    revalidatePath("/admin/jobs");
    revalidateTag("jobs", "max");

    return { success: true, job: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to toggle job status." };
  }
}

/**
 * Toggle 'featured' status of a job (pin to top of board).
 */
export async function toggleJobFeatured(id: string, featured: boolean) {
  try {
    await checkAuth();
    await connectToDatabase();

    const updated = await Job.findByIdAndUpdate(id, { featured }, { new: true });
    if (!updated) return { success: false, error: "Job not found." };

    revalidatePath("/career");
    revalidatePath("/admin/jobs");
    revalidateTag("jobs", "max");

    return { success: true, job: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to toggle featured status." };
  }
}

/**
 * Permanently delete a job posting.
 * Candidates who applied are PRESERVED as historical records.
 * Their jobSnapshot already holds all display data (title, type, location).
 * Active candidates (Pending/Reviewing/Shortlisted) are marked Withdrawn
 * so the admin pipeline count stays accurate and no ghost "Pending" entries appear.
 */
export async function deleteJob(id: string) {
  try {
    await checkAuth();
    if (!isValidObjectId(id)) {
      return { success: false, error: "Job posting not found." };
    }
    await connectToDatabase();

    const deleted = await Job.findByIdAndDelete(id);
    if (!deleted) {
      return { success: false, error: "Job posting not found." };
    }

    // ── Preserve history, close open pipeline slots ──
    // Candidates are kept permanently so admin can always see who applied
    // and how many. Their jobSnapshot field holds all display info even
    // after the Job document is gone.
    // We only move ACTIVE statuses to "Withdrawn" so they don't appear
    // as falsely "Pending" in the dashboard count.
    await Candidate.updateMany(
      {
        jobId: id,
        status: { $in: ["Pending", "Reviewing", "Shortlisted", "Interviewed"] },
      },
      { $set: { status: "Withdrawn" } }
    );

    revalidatePath("/career");
    revalidatePath("/admin/jobs");
    revalidatePath("/admin/candidates");
    revalidateTag("jobs", "max");

    return { success: true, message: "Job posting deleted successfully." };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete job posting." };
  }
}
