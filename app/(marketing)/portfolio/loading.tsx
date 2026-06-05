import PortfolioHero from "@/components/marketing/portfolio/portfolio-hero";
import { Skeleton } from "@/components/ui/skeleton";

export default function PortfolioLoading() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <PortfolioHero />
            
            <section className="w-full bg-[#fafafa] text-black py-20 lg:py-32">
                <div className="max-w-[1400px] mx-auto px-6 md:px-12">
                    
                    {/* Filter Navigation Skeleton */}
                    <div className="flex flex-wrap gap-2 md:gap-4 mb-16 pb-8 border-b border-black/10">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <Skeleton key={i} className="h-10 w-24 sm:w-32 bg-zinc-200" />
                        ))}
                    </div>

                    {/* Staggered Grid Skeleton */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-16">
                        
                        {/* LEFT COLUMN */}
                        <div className="flex flex-col gap-16 lg:gap-24">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="flex flex-col">
                                    <Skeleton 
                                        className="w-full aspect-[3/3] bg-zinc-200 mb-6"
                                        style={{ clipPath: "polygon(0 0, calc(100% - 80px) 0, 100% 80px, 100% 100%, 80px 100%, 0 calc(100% - 80px))" }}
                                    />
                                    <Skeleton className="h-6 w-32 mb-4 bg-zinc-200" />
                                    <Skeleton className="h-10 w-[90%] mb-2 bg-zinc-200" />
                                    <Skeleton className="h-10 w-[70%] mb-4 bg-zinc-200" />
                                    <div className="flex flex-wrap gap-2">
                                        <Skeleton className="h-8 w-24 bg-zinc-200 rounded-full" />
                                        <Skeleton className="h-8 w-32 bg-zinc-200 rounded-full" />
                                        <Skeleton className="h-8 w-20 bg-zinc-200 rounded-full" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* RIGHT COLUMN */}
                        <div className="flex flex-col gap-16 lg:gap-24 md:mt-32">
                            {[4, 5].map((i) => (
                                <div key={i} className="flex flex-col">
                                    <Skeleton 
                                        className="w-full aspect-[3/3] bg-zinc-200 mb-6"
                                        style={{ clipPath: "polygon(0 0, calc(100% - 80px) 0, 100% 80px, 100% 100%, 80px 100%, 0 calc(100% - 80px))" }}
                                    />
                                    <Skeleton className="h-6 w-32 mb-4 bg-zinc-200" />
                                    <Skeleton className="h-10 w-[90%] mb-2 bg-zinc-200" />
                                    <Skeleton className="h-10 w-[70%] mb-4 bg-zinc-200" />
                                    <div className="flex flex-wrap gap-2">
                                        <Skeleton className="h-8 w-24 bg-zinc-200 rounded-full" />
                                        <Skeleton className="h-8 w-32 bg-zinc-200 rounded-full" />
                                        <Skeleton className="h-8 w-20 bg-zinc-200 rounded-full" />
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}
