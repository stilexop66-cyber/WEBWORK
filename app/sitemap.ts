import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo.config";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";
import Job from "@/models/Job";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // ── Static pages ──────────────────────────────────────────────────────────
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/portfolio`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/career`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.7,
    },
  ];

  // ── Dynamic pages: Published Projects ─────────────────────────────────────
  let projectPages: MetadataRoute.Sitemap = [];
  try {
    await dbConnect();
    const projects = await Project.find({ published: true })
      .select("slug updatedAt images.cover")
      .lean();

    projectPages = projects.map((project) => ({
      url: `${SITE_URL}/portfolio/${project.slug}`,
      lastModified: project.updatedAt
        ? new Date(project.updatedAt)
        : new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
      ...(project.images?.cover && {
        images: [project.images.cover],
      }),
    }));
  } catch (error) {
    console.warn("[sitemap] Failed to fetch projects:", error);
  }

  // ── Dynamic pages: Active Job Postings ────────────────────────────────────
  let jobPages: MetadataRoute.Sitemap = [];
  try {
    await dbConnect();
    const jobs = await Job.find({ active: true })
      .select("slug updatedAt")
      .lean();

    jobPages = jobs.map((job) => ({
      url: `${SITE_URL}/career/${job.slug}`,
      lastModified: job.updatedAt ? new Date(job.updatedAt) : new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));
  } catch (error) {
    console.warn("[sitemap] Failed to fetch jobs:", error);
  }

  return [...staticPages, ...projectPages, ...jobPages];
}
