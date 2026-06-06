import ProjectHero from "@/components/marketing/portfolio/project-hero";
import ProjectDetails from "@/components/marketing/portfolio/project-details";
import { connectToDatabase } from "@/lib/db";
import Project from "@/models/Project";
import { unstable_cache } from "next/cache";

// ─── Caching Strategy ────────────────────────────────────────────────────────
// CURRENT (0–500 projects): Pure ISR — render on first request, cache 1 hour.
// Stale-while-revalidate means users are NEVER blocked. Scales perfectly.
//
// FUTURE (500+ projects): Uncomment generateStaticParams below to pre-build
// all pages at deploy time so even the first visitor gets an instant response.
// NOTE: generateStaticParams only runs once at BUILD time in production —
// the "generate-params: Xs" you saw in dev logs is a dev-mode-only artifact.
// ─────────────────────────────────────────────────────────────────────────────
export const revalidate = 3600;
export const dynamicParams = true;

// ── Uncomment this block when you have 500+ projects ──────────────────────
// const getCachedProjectSlugs = unstable_cache(
//     async () => {
//         await connectToDatabase();
//         const projects = await Project.find({ published: true }, { slug: 1, _id: 0 }).lean();
//         return projects.map((p: any) => ({ slug: p.slug as string }));
//     },
//     ["project-slugs"],
//     { revalidate: 3600, tags: ["projects"] }
// );
//
// export async function generateStaticParams() {
//     return getCachedProjectSlugs();
// }
// ─────────────────────────────────────────────────────────────────────────────

interface ProjectDetailPageProps {
    params: Promise<{ slug: string }>;
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
    const { slug } = await params;

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-white">
            <ProjectHero slug={slug} />
            <ProjectDetails slug={slug} />
        </main>
    );
}