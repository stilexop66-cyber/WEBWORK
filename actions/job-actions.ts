"use server";

import { getServerSession } from "next-auth/next";
import { revalidatePath, revalidateTag } from "next/cache";
import { connectToDatabase } from "../lib/db";
import Job from "../models/Job";
import { authOptions } from "../lib/auth";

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

// ─── Public Reads ────────────────────────────────────────────────────────────

/**
 * Get all jobs (admin) or only active ones (public job board).
 */
export async function getJobs(
  filters: { activeOnly?: boolean; featuredOnly?: boolean } = {}
) {
  try {
    await connectToDatabase();

    const query: Record<string, any> = {};
    if (filters.activeOnly) query.active = true;
    if (filters.featuredOnly) query.featured = true;

    const jobs = await Job.find(query).sort({ createdAt: -1 }).lean();

    return {
      success: true,
      jobs: JSON.parse(JSON.stringify(jobs)),
    };
  } catch (error: any) {
    console.error("getJobs error:", error);
    return { success: false, error: error.message || "Failed to load jobs." };
  }
}

/**
 * Get a single job by its URL slug (public job detail page).
 */
export async function getJobBySlug(slug: string) {
  try {
    await connectToDatabase();
    const job = await Job.findOne({ slug: slug.toLowerCase() }).lean();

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

/**
 * Get a single job by _id (admin edit view).
 */
export async function getJobById(id: string) {
  try {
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
    revalidateTag("jobs", "max"); // invalidate generateStaticParams cache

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
    revalidateTag("jobs", "max"); // invalidate generateStaticParams cache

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
    revalidateTag("jobs", "max"); // invalidate generateStaticParams cache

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
    revalidateTag("jobs", "max"); // invalidate generateStaticParams cache

    return { success: true, job: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to toggle featured status." };
  }
}

/**
 * Permanently delete a job posting.
 */
export async function deleteJob(id: string) {
  try {
    await checkAuth();
    await connectToDatabase();

    const deleted = await Job.findByIdAndDelete(id);
    if (!deleted) {
      return { success: false, error: "Job posting not found." };
    }

    revalidatePath("/career");
    revalidatePath("/admin/jobs");
    revalidateTag("jobs", "max"); // invalidate generateStaticParams cache

    return { success: true, message: "Job posting deleted successfully." };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete job posting." };
  }
}
