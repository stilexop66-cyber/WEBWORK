import { Skeleton } from "@/components/ui/skeleton";

export default function CareersPositionsSkeleton() {
    return (
        <section className="w-full bg-[#fafafa] text-black py-20 lg:py-32 flex flex-col items-center">
            <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center">

                {/* HEADER SKELETON */}
                <div className="flex flex-col items-center text-center w-full mb-16 lg:mb-24">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]" />
                        <Skeleton className="h-5 w-44 bg-zinc-200" />
                    </div>
                    <div className="flex flex-col items-center gap-4">
                        <Skeleton className="h-[3rem] sm:h-[5rem] lg:h-[7rem] w-[85vw] max-w-3xl bg-zinc-200" />
                        <Skeleton className="h-[3rem] sm:h-[5rem] lg:h-[7rem] w-[60vw] max-w-xl bg-zinc-200" />
                    </div>
                </div>

                {/* JOB CARD SKELETONS — matches real card layout */}
                <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 lg:gap-16">
                    {[1, 2, 3].map((i) => (
                        <div
                            key={i}
                            className="bg-white shadow-[0_8px_40px_rgba(0,0,0,0.07)] p-8 sm:p-12 lg:p-16 flex flex-col items-start"
                        >
                            {/* Job title badge */}
                            <Skeleton className="h-14 w-72 sm:w-96 bg-zinc-200 mb-8" />

                            {/* Description lines */}
                            <div className="w-full space-y-3 mb-10">
                                <Skeleton className="h-4 w-full bg-zinc-100" />
                                <Skeleton className="h-4 w-[96%] bg-zinc-100" />
                                <Skeleton className="h-4 w-[88%] bg-zinc-100" />
                                <Skeleton className="h-4 w-[72%] bg-zinc-100" />
                            </div>

                            {/* Meta bullets (type / location / experience / deadline) */}
                            <div className="flex flex-col gap-5 mb-10 w-full max-w-sm">
                                {[1, 2, 3, 4].map((j) => (
                                    <div key={j} className="flex items-center gap-4">
                                        <Skeleton className="h-6 w-6 rounded-full bg-zinc-200 shrink-0" />
                                        <Skeleton className="h-4 w-full bg-zinc-100" />
                                    </div>
                                ))}
                            </div>

                            {/* CTA button */}
                            <Skeleton className="h-14 w-64 bg-zinc-200" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
