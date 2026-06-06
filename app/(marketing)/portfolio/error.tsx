"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function PortfolioError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Portfolio page error:", error);
    }, [error]);

    return (
        <section className="w-full bg-white text-black py-32 flex flex-col items-center justify-center min-h-[50vh]">
            <div className="flex flex-col items-center text-center max-w-xl px-6">
                <span className="font-mono text-xs tracking-widest uppercase text-zinc-400 mb-4">
                    Could not load projects
                </span>
                <h2 className="font-test-national font-black text-4xl sm:text-6xl uppercase leading-none mb-6">
                    Something went wrong.
                </h2>
                <p className="font-tenor-sans text-zinc-500 text-base leading-relaxed mb-10">
                    We couldn&apos;t load the portfolio right now. This is usually a temporary issue.
                </p>
                <div className="flex gap-4 flex-wrap justify-center">
                    <button
                        onClick={reset}
                        className="bg-[#ccff00] text-black font-test-national font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-black hover:text-[#ccff00] transition-colors"
                    >
                        Try Again
                    </button>
                    <Link
                        href="/"
                        className="border border-zinc-200 text-black font-test-national font-black text-sm tracking-widest uppercase px-8 py-4 hover:border-black transition-colors"
                    >
                        Go Home
                    </Link>
                </div>
            </div>
        </section>
    );
}
