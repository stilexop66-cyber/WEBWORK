import { Suspense } from "react";
import type { Metadata } from "next";
import CareersHero from "@/components/marketing/careers/careers-hero";
import JobDetails from "@/components/marketing/careers/job-details";
import JsonLd from "@/components/shared/JsonLd";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import dbConnect from "@/lib/db";
import Job from "@/models/Job";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getJobPostingSchema,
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
    const job = await Job.findOne({ slug, active: true })
      .select("title overview description seo type experienceLevel location department skills")
      .lean();

    if (!job) {
      return {
        title: "Position Not Found",
        description: "This job posting doesn't exist or is no longer active.",
        robots: { index: false, follow: true },
      };
    }

    const title = job.seo?.metaTitle || `${job.title} — ${job.type} ${job.location}`;
    const description =
      job.seo?.metaDescription ||
      `Apply for ${job.title} at ${SITE_NAME}. ${job.type} position in ${job.location}. ${job.overview?.slice(0, 120) || ""}`;

    return {
      title,
      description,
      keywords: [
        job.title,
        `${job.title} job`,
        job.type || "",
        job.experienceLevel || "",
        job.location || "",
        job.department || "",
        ...(job.skills || []),
        "web developer jobs",
        "tech jobs Kolkata",
        "IT careers India",
        SITE_NAME,
      ].filter(Boolean),
      openGraph: {
        ...DEFAULT_OG,
        title: `${title} | ${SITE_NAME}`,
        description,
        url: `${SITE_URL}/career/${slug}`,
        type: "article",
      },
      twitter: {
        ...DEFAULT_TWITTER,
        title: `${title} | ${SITE_NAME}`,
        description,
      },
      alternates: {
        canonical: `/career/${slug}`,
      },
    };
  } catch {
    return {
      title: "Career Opportunity",
      description: `View this career opportunity at ${SITE_NAME}.`,
    };
  }
}

// Inline fallback for job details section
function JobDetailsFallback() {
    return (
        <section className="w-full bg-[#fafafa] text-black py-20 lg:py-32">
            <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row gap-12 lg:gap-20">
                {/* LEFT */}
                <div className="flex-1 min-w-0">
                    <Link href="/career" className="inline-flex items-center gap-2 font-jetbrains-mono text-[11px] tracking-widest uppercase text-zinc-500 mb-12">
                        <span className="text-lg leading-none">←</span> Back to Careers
                    </Link>
                    <div className="mb-10">
                        <Skeleton className="h-6 w-24 mb-6 bg-[#ccff00]/50" />
                        <Skeleton className="h-20 w-[80%] bg-zinc-200" />
                        <Skeleton className="h-20 w-[60%] bg-zinc-200 mt-2" />
                    </div>
                    <div className="flex flex-wrap gap-4 mb-14 pb-14 border-b-2 border-black/10">
                        {[1, 2, 3, 4].map((i) => (
                            <Skeleton key={i} className="h-10 w-32 bg-zinc-200" />
                        ))}
                    </div>
                    {[1, 2, 3].map((s) => (
                        <div key={s} className="mb-14 space-y-3">
                            <Skeleton className="h-8 w-64 bg-zinc-200 mb-6" />
                            <Skeleton className="h-4 w-full bg-zinc-100" />
                            <Skeleton className="h-4 w-[92%] bg-zinc-100" />
                            <Skeleton className="h-4 w-[85%] bg-zinc-100" />
                        </div>
                    ))}
                </div>
                {/* RIGHT: sticky card */}
                <div className="w-full lg:w-[340px] shrink-0">
                    <div className="sticky top-28 bg-white border-2 border-zinc-100 p-8 flex flex-col gap-6">
                        <Skeleton className="h-8 w-48 bg-zinc-200" />
                        <div className="w-8 h-[3px] bg-[#ccff00]" />
                        <div className="flex flex-col gap-5">
                            {[1, 2, 3, 4, 5, 6].map((i) => (
                                <div key={i} className="flex flex-col gap-2 pb-4 border-b border-zinc-50 last:border-0">
                                    <Skeleton className="h-3 w-20 bg-zinc-100" />
                                    <Skeleton className="h-5 w-full bg-zinc-200" />
                                </div>
                            ))}
                        </div>
                        <Skeleton className="h-14 w-full bg-zinc-200 mt-2" />
                    </div>
                </div>
            </div>
        </section>
    );
}

interface JobPostingPageProps {
    params: Promise<{ slug: string }>;
}

export default async function JobPostingPage({ params }: JobPostingPageProps) {
    const { slug } = await params;

    // Fetch job data for JSON-LD
    let jobJsonLd = null;
    try {
        await dbConnect();
        const job = await Job.findOne({ slug, active: true })
            .select("title overview description slug location type createdAt deadline salary skills experienceLevel department")
            .lean();

        if (job) {
            jobJsonLd = getJobPostingSchema({
                title: job.title,
                description: (job as any).description || job.overview || "",
                overview: job.overview || "",
                slug: job.slug,
                location: job.location || "Remote",
                type: job.type || "Full-time",
                datePosted: job.createdAt
                    ? new Date(job.createdAt).toISOString()
                    : new Date().toISOString(),
                deadline: job.deadline
                    ? new Date(job.deadline).toISOString()
                    : undefined,
                salaryMin: job.salary?.disclosed ? job.salary?.min : undefined,
                salaryMax: job.salary?.disclosed ? job.salary?.max : undefined,
                salaryCurrency: job.salary?.currency,
                salaryPeriod: job.salary?.period,
                skills: (job as any).skills || [],
                experienceLevel: job.experienceLevel,
                department: (job as any).department,
            });
        }
    } catch {
        // Silently fail — page still renders
    }

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            {/* Breadcrumb JSON-LD */}
            <JsonLd
                data={getBreadcrumbSchema([
                    { name: "Home", url: SITE_URL },
                    { name: "Careers", url: `${SITE_URL}/career` },
                    { name: "Position", url: `${SITE_URL}/career/${slug}` },
                ])}
            />

            {/* JobPosting JSON-LD — powers Google Jobs integration */}
            {jobJsonLd && <JsonLd data={jobJsonLd} />}

            {/* Hero is static — renders instantly */}
            <CareersHero />

            {/* Job details stream in from DB */}
            <Suspense fallback={<JobDetailsFallback />}>
                <JobDetails slug={slug} />
            </Suspense>
        </main>
    );
}