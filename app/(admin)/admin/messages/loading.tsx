function SkeletonRow() {
    return (
        <tr className="border-b border-zinc-800/60 animate-pulse">
            <td className="px-6 py-4"><div className="h-3 w-20 bg-zinc-800 rounded" /></td>
            <td className="px-6 py-4"><div className="h-3 w-28 bg-zinc-800 rounded" /></td>
            <td className="px-6 py-4">
                <div className="space-y-1.5">
                    <div className="h-3 w-36 bg-zinc-800 rounded" />
                    <div className="h-2.5 w-24 bg-zinc-800/60 rounded" />
                </div>
            </td>
            <td className="px-6 py-4"><div className="h-5 w-20 bg-zinc-800 rounded" /></td>
            <td className="px-6 py-4"><div className="h-3 w-48 bg-zinc-800 rounded" /></td>
            <td className="px-6 py-4 text-right"><div className="h-7 w-16 bg-zinc-800 rounded-lg ml-auto" /></td>
        </tr>
    );
}

export default function MessagesLoading() {
    return (
        <main className="p-8 pb-20 w-full min-h-screen">
            <div className="max-w-[1200px] mx-auto">
                <div className="mb-8 space-y-2 animate-pulse">
                    <div className="h-8 w-56 bg-zinc-800 rounded" />
                    <div className="h-3 w-72 bg-zinc-800/60 rounded" />
                </div>

                <div className="bg-zinc-900/40 rounded-2xl border border-zinc-800 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm whitespace-nowrap">
                            <thead className="border-b border-zinc-800 bg-zinc-900/60">
                                <tr>
                                    {["Date", "Name", "Contact", "Service", "Message", "Actions"].map(h => (
                                        <th key={h} className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-zinc-600">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </main>
    );
}
