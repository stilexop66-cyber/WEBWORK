"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function JobError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Job detail error:", error);
    }, [error]);

    return (
        <section className="w-full bg-[#fafafa] text-black py-32 flex flex-col items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center text-center max-w-xl px-6">
                <span className="font-mono text-xs tracking-widest uppercase text-zinc-400 mb-4">
                    Job could not load
                </span>
                <h2 className="font-test-national font-black text-4xl sm:text-6xl uppercase leading-none mb-6">
                    Something went wrong.
                </h2>
                <p className="font-tenor-sans text-zinc-500 text-base leading-relaxed mb-10">
                    This job posting couldn&apos;t be loaded. It may have been closed or there was a temporary issue.
                </p>
                <div className="flex gap-4 flex-wrap justify-center">
                    <button
                        onClick={reset}
                        className="bg-[#ccff00] text-black font-test-national font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-black hover:text-[#ccff00] transition-colors"
                    >
                        Try Again
                    </button>
                    <Link
                        href="/career"
                        className="border border-zinc-200 text-black font-test-national font-black text-sm tracking-widest uppercase px-8 py-4 hover:border-black transition-colors"
                    >
                        Back to Careers
                    </Link>
                </div>
            </div>
        </section>
    );
}
