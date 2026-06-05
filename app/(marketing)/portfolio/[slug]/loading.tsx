import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectDetailLoading() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-white">
            
            {/* HERO SKELETON */}
            <section className="w-full bg-[#050505] text-white pt-32 pb-20 lg:pt-40 lg:pb-32 relative overflow-hidden">
                <div className="w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-12 relative z-10">
                    <div className="flex flex-col items-center text-center">
                        <Skeleton className="h-6 w-32 mb-6 bg-zinc-800" />
                        <Skeleton className="h-[4rem] sm:h-[6rem] md:h-[8rem] w-[80%] max-w-4xl bg-zinc-800 mb-8" />
                        
                        <div className="flex flex-wrap justify-center gap-2">
                            {[1, 2, 3].map((i) => (
                                <Skeleton key={i} className="h-8 w-24 bg-zinc-800 rounded-full" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* DETAILS SKELETON */}
            <section className="w-full bg-white text-black py-20 lg:py-32">
                <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-16 lg:gap-24">
                    
                    {/* Back button */}
                    <div className="flex items-center gap-4">
                        <Link href="/portfolio" className="inline-flex items-center gap-2 font-jetbrains-mono text-[11px] tracking-widest uppercase text-zinc-500 hover:text-black transition-colors">
                            <ArrowLeft className="w-4 h-4" /> Back to Portfolio
                        </Link>
                    </div>

                    {/* Cover Image Skeleton */}
                    <Skeleton className="w-full aspect-[16/9] lg:aspect-[21/9] bg-zinc-100" />

                    {/* Meta Grid Skeleton */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-y border-zinc-100">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex flex-col gap-2">
                                <Skeleton className="h-4 w-16 bg-zinc-100" />
                                <Skeleton className="h-6 w-32 bg-zinc-200" />
                            </div>
                        ))}
                    </div>

                    {/* Description Skeleton */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                        <div className="lg:col-span-4">
                            <Skeleton className="h-10 w-48 bg-zinc-200 mb-6" />
                        </div>
                        <div className="lg:col-span-8 space-y-4">
                            <Skeleton className="h-5 w-full bg-zinc-100" />
                            <Skeleton className="h-5 w-[95%] bg-zinc-100" />
                            <Skeleton className="h-5 w-[90%] bg-zinc-100" />
                            <Skeleton className="h-5 w-full bg-zinc-100 mt-6" />
                            <Skeleton className="h-5 w-[85%] bg-zinc-100" />
                        </div>
                    </div>

                    {/* Content Blocks Skeleton */}
                    {[1, 2].map((i) => (
                        <div key={i} className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
                            <div className="lg:col-span-4">
                                <Skeleton className="h-10 w-48 bg-zinc-200 mb-6" />
                            </div>
                            <div className="lg:col-span-8 space-y-4 bg-zinc-50 p-8 sm:p-12 border border-zinc-100 shadow-[4px_4px_0px_black]">
                                <Skeleton className="h-5 w-full bg-zinc-200" />
                                <Skeleton className="h-5 w-[95%] bg-zinc-200" />
                                <Skeleton className="h-5 w-[90%] bg-zinc-200" />
                                <Skeleton className="h-5 w-full bg-zinc-200 mt-4" />
                            </div>
                        </div>
                    ))}

                    {/* Gallery Skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                        {[1, 2].map((i) => (
                            <Skeleton key={i} className="w-full aspect-video bg-zinc-100" />
                        ))}
                    </div>

                </div>
            </section>
        </main>
    );
}
