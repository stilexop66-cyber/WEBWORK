import CareersHero from "@/components/marketing/careers/careers-hero";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

export default function JobDetailLoading() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <CareersHero />
            
            <section className="w-full bg-[#fafafa] text-black py-20 lg:py-32">
                <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row gap-12 lg:gap-20">
                    
                    {/* LEFT COLUMN: Content Skeleton */}
                    <div className="flex-1 min-w-0">
                        {/* Back Link */}
                        <Link
                            href="/career"
                            className="inline-flex items-center gap-2 font-jetbrains-mono text-[11px] tracking-widest uppercase text-zinc-500 hover:text-black transition-colors mb-12"
                        >
                            <span className="text-lg leading-none">←</span> Back to Careers
                        </Link>

                        {/* Job Title Skeleton */}
                        <div className="mb-10">
                            <Skeleton className="h-6 w-24 mb-6 bg-[#ccff00]/50" />
                            <Skeleton className="h-[3rem] sm:h-[4rem] md:h-[6rem] w-[80%] bg-zinc-200" />
                            <Skeleton className="h-[3rem] sm:h-[4rem] md:h-[6rem] w-[60%] bg-zinc-200 mt-2" />
                        </div>

                        {/* Quick Meta Row Skeleton */}
                        <div className="flex flex-wrap gap-4 mb-14 pb-14 border-b-2 border-black/10">
                            {[1, 2, 3, 4].map((i) => (
                                <Skeleton key={i} className="h-10 w-32 bg-zinc-200" />
                            ))}
                        </div>

                        {/* Sections Skeleton */}
                        {[1, 2, 3].map((section) => (
                            <div key={section} className="mb-14">
                                <div className="flex items-center gap-4 mb-8">
                                    <Skeleton className="h-4 w-6 bg-zinc-200" />
                                    <Skeleton className="h-8 w-64 bg-zinc-200" />
                                </div>
                                <div className="space-y-4">
                                    <Skeleton className="h-4 w-full bg-zinc-100" />
                                    <Skeleton className="h-4 w-[95%] bg-zinc-100" />
                                    <Skeleton className="h-4 w-[90%] bg-zinc-100" />
                                    <Skeleton className="h-4 w-[85%] bg-zinc-100" />
                                    <Skeleton className="h-4 w-[92%] bg-zinc-100" />
                                </div>
                            </div>
                        ))}
                        
                        {/* CTA Skeleton */}
                        <div className="pt-10 border-t-2 border-black/10">
                            <Skeleton className="h-14 w-48 bg-zinc-200" />
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Sticky Summary Card Skeleton */}
                    <div className="w-full lg:w-[340px] shrink-0">
                        <div className="sticky top-28 bg-white border-2 border-zinc-100 shadow-sm p-8 flex flex-col gap-6">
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
        </main>
    );
}
