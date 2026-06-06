"use server";

import { getServerSession } from "next-auth/next";
import { revalidatePath, revalidateTag } from "next/cache";
import { connectToDatabase } from "../lib/db";
import Project from "../models/Project";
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
export type ProjectPayload = {
  title: string;
  slug: string;
  client?: string;
  clientWebsite?: string;
  industry?: string;
  serviceType: string;
  techStack: string[];
  timeline: string;
  tagline?: string;
  description: string;
  challenge?: string;
  solution?: string;
  results?: string;
  images: {
    cover: string;
    thumbnail?: string;
    gallery?: string[];
  };
  tags?: string[];
  featured?: boolean;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
  };
  liveUrl?: string;
  caseStudyUrl?: string;
  published?: boolean;
};

// ─── Public Reads ────────────────────────────────────────────────────────────

/**
 * Fetch all projects (admin view) or only published ones (public view).
 */
export async function getProjects(
  filters: { featuredOnly?: boolean; publishedOnly?: boolean } = {}
) {
  try {
    await connectToDatabase();

    const query: Record<string, any> = {};
    if (filters.publishedOnly) query.published = true;
    if (filters.featuredOnly) query.featured = true;

    const projects = await Project.find(query)
      .sort({ createdAt: -1 })
      .lean();

    return {
      success: true,
      projects: JSON.parse(JSON.stringify(projects)),
    };
  } catch (error: any) {
    console.error("getProjects error:", error);
    return { success: false, error: error.message || "Failed to load projects." };
  }
}

/**
 * Fetch a single project by its URL slug (public page).
 */
export async function getProjectBySlug(slug: string) {
  try {
    await connectToDatabase();
    const project = await Project.findOne({ slug: slug.toLowerCase() }).lean();

    if (!project) {
      return { success: false, error: "Project not found." };
    }

    return {
      success: true,
      project: JSON.parse(JSON.stringify(project)),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Fetch a single project by its MongoDB _id (admin edit view).
 */
export async function getProjectById(id: string) {
  try {
    await connectToDatabase();
    const project = await Project.findById(id).lean();

    if (!project) {
      return { success: false, error: "Project not found." };
    }

    return {
      success: true,
      project: JSON.parse(JSON.stringify(project)),
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

// ─── Admin Writes ────────────────────────────────────────────────────────────

/**
 * Create a new portfolio project.
 */
export async function createProject(data: ProjectPayload) {
  try {
    await checkAuth();
    await connectToDatabase();

    const slugLower = data.slug.toLowerCase();
    const existing = await Project.findOne({ slug: slugLower });
    if (existing) {
      return { success: false, error: "A project with this slug already exists." };
    }

    const newProject = await Project.create({
      ...data,
      slug: slugLower,
      images: {
        cover: data.images.cover,
        thumbnail: data.images.thumbnail || data.images.cover,
        gallery: data.images.gallery || [],
      },
      tags: data.tags || [],
      featured: data.featured ?? false,
      published: data.published ?? false,
    });

    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${slugLower}`);
    revalidatePath("/");
    revalidatePath("/admin/projects");
    revalidateTag("projects", "max"); // invalidate generateStaticParams cache

    return {
      success: true,
      project: JSON.parse(JSON.stringify(newProject)),
    };
  } catch (error: any) {
    console.error("createProject error:", error);
    return { success: false, error: error.message || "Failed to create project." };
  }
}

/**
 * Update an existing project by _id.
 */
export async function updateProject(id: string, data: ProjectPayload) {
  try {
    await checkAuth();
    await connectToDatabase();

    const slugLower = data.slug.toLowerCase();

    // Ensure slug uniqueness (exclude self)
    const existing = await Project.findOne({ slug: slugLower, _id: { $ne: id } });
    if (existing) {
      return { success: false, error: "A project with this slug already exists." };
    }

    const updated = await Project.findByIdAndUpdate(
      id,
      {
        ...data,
        slug: slugLower,
        images: {
          cover: data.images.cover,
          thumbnail: data.images.thumbnail || data.images.cover,
          gallery: data.images.gallery || [],
        },
        tags: data.tags || [],
        featured: data.featured ?? false,
        published: data.published ?? false,
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return { success: false, error: "Project not found." };
    }

    revalidatePath("/portfolio");
    revalidatePath(`/portfolio/${slugLower}`);
    revalidatePath("/");
    revalidatePath("/admin/projects");
    revalidateTag("projects", "max"); // invalidate generateStaticParams cache

    return {
      success: true,
      project: JSON.parse(JSON.stringify(updated)),
    };
  } catch (error: any) {
    console.error("updateProject error:", error);
    return { success: false, error: error.message || "Failed to update project." };
  }
}

/**
 * Toggle the 'published' flag on a project (quick publish / unpublish).
 */
export async function toggleProjectPublished(id: string, published: boolean) {
  try {
    await checkAuth();
    await connectToDatabase();

    const updated = await Project.findByIdAndUpdate(
      id,
      { published },
      { new: true }
    );

    if (!updated) return { success: false, error: "Project not found." };

    revalidatePath("/portfolio");
    revalidatePath("/");
    revalidatePath("/admin/projects");
    revalidateTag("projects", "max"); // invalidate generateStaticParams cache

    return { success: true, project: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to toggle publish status." };
  }
}

/**
 * Toggle the 'featured' flag on a project.
 */
export async function toggleProjectFeatured(id: string, featured: boolean) {
  try {
    await checkAuth();
    await connectToDatabase();

    const updated = await Project.findByIdAndUpdate(
      id,
      { featured },
      { new: true }
    );

    if (!updated) return { success: false, error: "Project not found." };

    revalidatePath("/portfolio");
    revalidatePath("/");
    revalidatePath("/admin/projects");
    revalidateTag("projects", "max"); // invalidate generateStaticParams cache

    return { success: true, project: JSON.parse(JSON.stringify(updated)) };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to toggle featured status." };
  }
}

/**
 * Permanently delete a project.
 */
export async function deleteProject(id: string) {
  try {
    await checkAuth();
    await connectToDatabase();

    const deleted = await Project.findByIdAndDelete(id);

    if (!deleted) {
      return { success: false, error: "Project not found." };
    }

    revalidatePath("/portfolio");
    revalidatePath("/");
    revalidatePath("/admin/projects");
    revalidateTag("projects", "max"); // invalidate generateStaticParams cache

    return { success: true, message: "Project deleted successfully." };
  } catch (error: any) {
    return { success: false, error: error.message || "Failed to delete project." };
  }
}
