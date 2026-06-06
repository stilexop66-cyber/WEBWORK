export default function AdminsLoading() {
    return (
        <div className="space-y-8">
            <div className="space-y-1 animate-pulse">
                <div className="h-7 w-48 bg-zinc-800 rounded" />
                <div className="h-3 w-64 bg-zinc-800/60 rounded" />
            </div>

            <div className="bg-zinc-900/40 border border-zinc-800 rounded-2xl overflow-hidden animate-pulse">
                <div className="px-6 py-4 border-b border-zinc-800 flex justify-between items-center">
                    <div className="h-4 w-32 bg-zinc-800 rounded" />
                    <div className="h-8 w-28 bg-zinc-800 rounded-xl" />
                </div>
                {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="flex items-center justify-between px-6 py-4 border-b border-zinc-800/50">
                        <div className="space-y-1.5">
                            <div className="h-3 w-40 bg-zinc-800 rounded" />
                            <div className="h-2.5 w-24 bg-zinc-800/60 rounded" />
                        </div>
                        <div className="h-7 w-20 bg-zinc-800 rounded-lg" />
                    </div>
                ))}
            </div>
        </div>
    );
}
