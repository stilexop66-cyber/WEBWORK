import { Suspense } from "react";
import type { Metadata } from "next";
import ProjectHero from "@/components/marketing/portfolio/project-hero";
import ProjectDetails from "@/components/marketing/portfolio/project-details";
import JsonLd from "@/components/shared/JsonLd";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getProjectSchema,
  getBreadcrumbSchema,
} from "@/lib/seo.config";

export const revalidate = 3600;
export const dynamicParams = true;

// ─── Dynamic SEO Metadata ───────────────────────────────────────────────────
interface GenerateMetadataProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata(
  { params }: GenerateMetadataProps
): Promise<Metadata> {
  const { slug } = await params;

  try {
    await dbConnect();
    const project = await Project.findOne({ slug, published: true })
      .select("title tagline description seo images tags client techStack")
      .lean();

    if (!project) {
      return {
        title: "Project Not Found",
        description: "The project you're looking for doesn't exist or has been moved.",
        robots: { index: false, follow: true },
      };
    }

    const title = project.seo?.metaTitle || project.title;
    const description =
      project.seo?.metaDescription ||
      project.tagline ||
      `${project.title} — a premium web project by ${SITE_NAME}. View the full case study.`;
    const ogImage = project.seo?.ogImage || project.images?.cover;

    return {
      title,
      description,
      keywords: [
        ...(project.tags || []),
        ...(project.techStack || []),
        "web design case study",
        "portfolio project",
        project.client || "",
        "WebWorks Studio",
      ].filter(Boolean),
      openGraph: {
        ...DEFAULT_OG,
        title: `${title} | ${SITE_NAME}`,
        description,
        url: `${SITE_URL}/portfolio/${slug}`,
        type: "article",
        ...(ogImage && {
          images: [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: `${project.title} — Project by ${SITE_NAME}`,
            },
          ],
        }),
      },
      twitter: {
        ...DEFAULT_TWITTER,
        title: `${title} | ${SITE_NAME}`,
        description,
        ...(ogImage && { images: [ogImage] }),
      },
      alternates: {
        canonical: `/portfolio/${slug}`,
      },
    };
  } catch {
    return {
      title: "Project",
      description: `View this project by ${SITE_NAME}.`,
    };
  }
}

// Inline fallback for details section (hero loads instantly from slug, details hit DB)
function ProjectDetailsFallback() {
  return (
    <section className="w-full bg-white text-black py-20 lg:py-32">
      <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-16 lg:gap-24">
        <div className="flex items-center gap-4">
          <Link href="/portfolio" className="inline-flex items-center gap-2 font-jetbrains-mono text-[11px] tracking-widest uppercase text-zinc-500">
            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
          </Link>
        </div>
        <Skeleton className="w-full aspect-[16/9] lg:aspect-[21/9] bg-zinc-100" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-zinc-100">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="h-4 w-16 bg-zinc-100" />
              <Skeleton className="h-6 w-32 bg-zinc-200" />
            </div>
          ))}
        </div>
        <div className="space-y-4">
          <Skeleton className="h-5 w-full bg-zinc-100" />
          <Skeleton className="h-5 w-[90%] bg-zinc-100" />
          <Skeleton className="h-5 w-[80%] bg-zinc-100" />
        </div>
      </div>
    </section>
  );
}

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;

  // Fetch project data for JSON-LD (separate from generateMetadata to avoid double-fetch thanks to memoization)
  let projectJsonLd = null;
  try {
    await dbConnect();
    const project = await Project.findOne({ slug, published: true })
      .select("title tagline description slug images client techStack createdAt liveUrl")
      .lean();

    if (project) {
      projectJsonLd = getProjectSchema({
        title: project.title,
        description: project.tagline || project.description?.slice(0, 200) || "",
        slug: project.slug,
        coverImage: project.images?.cover || "",
        client: project.client,
        techStack: project.techStack,
        datePublished: project.createdAt
          ? new Date(project.createdAt).toISOString()
          : undefined,
        liveUrl: project.liveUrl,
      });
    }
  } catch {
    // Silently fail — page still renders
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-start w-full bg-white">
      {/* Breadcrumb JSON-LD */}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Portfolio", url: `${SITE_URL}/portfolio` },
          { name: "Project", url: `${SITE_URL}/portfolio/${slug}` },
        ])}
      />

      {/* CreativeWork JSON-LD */}
      {projectJsonLd && <JsonLd data={projectJsonLd} />}

      {/* Hero fetches project title/tags from DB */}
      <Suspense fallback={
        <section className="w-full bg-[#050505] text-white pt-32 pb-20 lg:pt-40 lg:pb-32">
          <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center text-center gap-6">
            <Skeleton className="h-6 w-32 bg-zinc-800" />
            <Skeleton className="h-24 w-[80%] max-w-4xl bg-zinc-800" />
            <div className="flex gap-2">
              {[1, 2, 3].map(i => <Skeleton key={i} className="h-8 w-24 bg-zinc-800 rounded-full" />)}
            </div>
          </div>
        </section>
      }>
        <ProjectHero slug={slug} />
      </Suspense>

      {/* Details section — streams in independently */}
      <Suspense fallback={<ProjectDetailsFallback />}>
        <ProjectDetails slug={slug} />
      </Suspense>
    </main>
  );
}