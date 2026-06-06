import { Suspense } from "react";
import ProjectHero from "@/components/marketing/portfolio/project-hero";
import ProjectDetails from "@/components/marketing/portfolio/project-details";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const revalidate = 3600;
export const dynamicParams = true;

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

    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-white">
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