"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Global error:", error);
    }, [error]);

    return (
        <html lang="en">
            <body className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center px-6">
                <div className="flex flex-col items-center text-center max-w-2xl">
                    <span className="font-mono text-[#ccff00] text-sm tracking-widest uppercase mb-6">
                        500 — Server Error
                    </span>
                    <h1 className="text-[4rem] sm:text-[6rem] font-black uppercase leading-none tracking-wide mb-6">
                        Something<br />Broke.
                    </h1>
                    <p className="text-zinc-400 text-lg leading-relaxed mb-10">
                        Our server hit an unexpected error. Don&apos;t worry — we&apos;ve been notified. Try refreshing the page.
                    </p>
                    <div className="flex gap-4 flex-wrap justify-center">
                        <button
                            onClick={reset}
                            className="bg-[#ccff00] text-black font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-white transition-colors"
                        >
                            Try Again
                        </button>
                        <Link
                            href="/"
                            className="border border-zinc-700 text-white font-black text-sm tracking-widest uppercase px-8 py-4 hover:border-white transition-colors"
                        >
                            Go Home
                        </Link>
                    </div>
                </div>
            </body>
        </html>
    );
}
