import Link from "next/link";

export default function NotFound() {
    return (
        <main className="min-h-screen bg-[#050505] text-white flex flex-col items-center justify-center px-6">
            <div className="flex flex-col items-center text-center max-w-2xl">
                <span className="font-mono text-[#ccff00] text-sm tracking-widest uppercase mb-6">
                    404 — Page Not Found
                </span>
                <h1 className="text-[5rem] sm:text-[8rem] font-black uppercase leading-none tracking-wide mb-6">
                    Lost?
                </h1>
                <p className="text-zinc-400 text-lg leading-relaxed mb-10">
                    The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
                </p>
                <div className="flex gap-4 flex-wrap justify-center">
                    <Link
                        href="/"
                        className="bg-[#ccff00] text-black font-black text-sm tracking-widest uppercase px-8 py-4 hover:bg-white transition-colors"
                    >
                        Go Home
                    </Link>
                    <Link
                        href="/portfolio"
                        className="border border-zinc-700 text-white font-black text-sm tracking-widest uppercase px-8 py-4 hover:border-white transition-colors"
                    >
                        View Portfolio
                    </Link>
                </div>
            </div>
        </main>
    );
}
