import { Users } from "lucide-react";

function SkeletonRow() {
    return (
        <div className="flex items-center gap-4 px-4 py-3.5 border-b border-zinc-800/60 animate-pulse">
            <div className="h-8 w-8 rounded-full bg-zinc-800 shrink-0" />
            <div className="flex-1 space-y-1.5">
                <div className="h-3 w-36 bg-zinc-800 rounded" />
                <div className="h-2.5 w-24 bg-zinc-800/60 rounded" />
            </div>
            <div className="h-3 w-24 bg-zinc-800 rounded hidden sm:block" />
            <div className="h-5 w-16 bg-zinc-800 rounded-lg" />
            <div className="h-7 w-7 bg-zinc-800 rounded-lg" />
        </div>
    );
}

export default function CandidatesLoading() {
    return (
        <div className="space-y-8">
            <div className="space-y-1">
                <h1 className="text-2xl font-black text-white tracking-wide flex items-center gap-2">
                    <Users className="h-6 w-6 text-violet-500" />
                    Manage Applicants
                </h1>
                <p className="text-xs text-zinc-500">Loading candidate applications...</p>
            </div>

            {/* Filter bar skeleton */}
            <div className="flex flex-wrap gap-3 animate-pulse">
                {[1, 2, 3, 4].map(i => (
                    <div key={i} className="h-8 w-24 bg-zinc-800 rounded-xl" />
                ))}
            </div>

            {/* Table skeleton */}
            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden">
                {/* Header */}
                <div className="flex items-center gap-4 px-4 py-3 border-b border-zinc-800 bg-zinc-900/60 animate-pulse">
                    {[120, 80, 100, 60, 70].map((w, i) => (
                        <div key={i} className="h-2.5 bg-zinc-700 rounded" style={{ width: w }} />
                    ))}
                </div>
                {Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)}
            </div>
        </div>
    );
}
