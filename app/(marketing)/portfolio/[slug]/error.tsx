"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function ProjectError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Project detail error:", error);
    }, [error]);

    return (
        <section className="w-full bg-white text-black py-32 flex flex-col items-center justify-center min-h-[60vh]">
            <div className="flex flex-col items-center text-center max-w-xl px-6">
                <span className="font-mono text-xs tracking-widest uppercase text-zinc-400 mb-4">
                    Project could not load
                </span>
                <h2 className="font-test-national font-black text-4xl sm:text-6xl uppercase leading-none mb-6">
                    Something went wrong.
                </h2>
                <p className="font-tenor-sans text-zinc-500 text-base leading-relaxed mb-10">
                    This project couldn&apos;t be loaded right now. It may have been moved or there was a temporary issue.
                </p>
                <div className="flex gap-4 flex-wrap justify-center">
                    <button
                        onClick={reset}
                        className="bg-[#ccff00] text-black font-test-national font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-black hover:text-[#ccff00] transition-colors"
                    >
                        Try Again
                    </button>
                    <Link
                        href="/portfolio"
                        className="border border-zinc-200 text-black font-test-national font-black text-sm tracking-widest uppercase px-8 py-4 hover:border-black transition-colors"
                    >
                        Back to Portfolio
                    </Link>
                </div>
            </div>
        </section>
    );
}
