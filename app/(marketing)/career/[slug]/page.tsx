import JobDetails from "@/components/marketing/careers/job-details";
import CareersHero from "@/components/marketing/careers/careers-hero";
import { connectToDatabase } from "@/lib/db";
import Job from "@/models/Job";
import { unstable_cache } from "next/cache";

// ─── Caching Strategy ────────────────────────────────────────────────────────
// CURRENT (0–500 jobs): Pure ISR — render on first request, cache 1 hour.
// Stale-while-revalidate means users are NEVER blocked. Scales perfectly.
//
// FUTURE (500+ jobs): Uncomment generateStaticParams below to pre-build
// all pages at deploy time so even the first visitor gets an instant response.
// NOTE: generateStaticParams only runs once at BUILD time in production —
// the "generate-params: Xs" you saw in dev logs is a dev-mode-only artifact.
// ─────────────────────────────────────────────────────────────────────────────
export const revalidate = 3600;
export const dynamicParams = true;

// ── Uncomment this block when you have 500+ jobs ──────────────────────────
// const getCachedJobSlugs = unstable_cache(
//     async () => {
//         await connectToDatabase();
//         const jobs = await Job.find({ active: true }, { slug: 1, _id: 0 }).lean();
//         return jobs.map((j: any) => ({ slug: j.slug as string }));
//     },
//     ["job-slugs"],
//     { revalidate: 3600, tags: ["jobs"] }
// );
//
// export async function generateStaticParams() {
//     return getCachedJobSlugs();
// }
// ─────────────────────────────────────────────────────────────────────────────

interface JobPostingPageProps {
    params: Promise<{ slug: string }>;
}

export default async function JobPostingPage({ params }: JobPostingPageProps) {
    const { slug } = await params;

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <CareersHero />
            <JobDetails slug={slug} />
        </main>
    );
}