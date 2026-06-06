import { Skeleton } from "@/components/ui/skeleton";

export default function PortfolioGridSkeleton() {
    return (
        <section className="w-full bg-white text-black py-20 lg:py-32 flex flex-col items-center">

            {/* HEADER SKELETON */}
            <div className="flex flex-col items-center text-center mb-16 lg:mb-24 w-full px-6">
                <div className="flex items-center gap-4 mb-8">
                    <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]" />
                    <Skeleton className="h-5 w-44 bg-zinc-200" />
                </div>
                <div className="flex flex-col items-center gap-4">
                    <Skeleton className="h-[3rem] sm:h-[5rem] lg:h-[7rem] w-[85vw] max-w-3xl bg-zinc-200" />
                    <Skeleton className="h-[3rem] sm:h-[5rem] lg:h-[7rem] w-[65vw] max-w-xl bg-zinc-200" />
                </div>
            </div>

            {/* GRID SKELETON — matches real 2-col layout */}
            <div className="w-full max-w-[1300px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-white p-4 sm:p-6 lg:p-8 shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-zinc-100 flex flex-col">
                        {/* Image */}
                        <Skeleton className="w-full aspect-[4/3] bg-zinc-200 mb-6 sm:mb-8" />
                        {/* Service type */}
                        <Skeleton className="h-4 w-28 mb-3 bg-zinc-200" />
                        {/* Title */}
                        <Skeleton className="h-8 w-[85%] mb-2 bg-zinc-200" />
                        <Skeleton className="h-8 w-[60%] mb-4 bg-zinc-200" />
                        {/* Tagline */}
                        <Skeleton className="h-4 w-full mb-2 bg-zinc-100" />
                        <Skeleton className="h-4 w-[75%] mb-8 bg-zinc-100" />
                        {/* CTA Button */}
                        <Skeleton className="h-12 w-44 bg-zinc-200 mt-auto" />
                    </div>
                ))}
            </div>
        </section>
    );
}
