import { Skeleton } from "@/components/ui/skeleton";

export default function AdminProjectsLoading() {
    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between">
                <div>
                    <Skeleton className="h-8 w-32 bg-zinc-200 mb-2" />
                    <Skeleton className="h-4 w-64 bg-zinc-100" />
                </div>
                <Skeleton className="h-10 w-32 bg-zinc-200" />
            </div>

            <div className="rounded-md border mt-8">
                <div className="border-b px-4 py-3 flex items-center justify-between">
                    <Skeleton className="h-9 w-[250px] bg-zinc-100" />
                    <Skeleton className="h-9 w-[100px] bg-zinc-100" />
                </div>
                
                {/* Table Header */}
                <div className="border-b px-4 py-3 flex items-center gap-4 bg-zinc-50/50">
                    <Skeleton className="h-4 w-[40px] bg-zinc-200" />
                    <Skeleton className="h-4 w-1/4 bg-zinc-200" />
                    <Skeleton className="h-4 w-1/4 bg-zinc-200" />
                    <Skeleton className="h-4 w-1/4 bg-zinc-200" />
                    <Skeleton className="h-4 w-[100px] bg-zinc-200" />
                </div>

                {/* Table Rows */}
                <div className="flex flex-col">
                    {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                        <div key={i} className="border-b px-4 py-4 flex items-center gap-4">
                            <Skeleton className="h-10 w-10 bg-zinc-200 rounded-md" />
                            <div className="w-1/4 flex flex-col gap-2">
                                <Skeleton className="h-4 w-3/4 bg-zinc-200" />
                                <Skeleton className="h-3 w-1/2 bg-zinc-100" />
                            </div>
                            <div className="w-1/4 flex gap-2">
                                <Skeleton className="h-6 w-16 bg-zinc-200 rounded-full" />
                            </div>
                            <Skeleton className="h-4 w-1/4 bg-zinc-100" />
                            <div className="w-[100px] flex justify-end gap-2">
                                <Skeleton className="h-8 w-8 bg-zinc-200 rounded-md" />
                                <Skeleton className="h-8 w-8 bg-zinc-200 rounded-md" />
                            </div>
                        </div>
                    ))}
                </div>
                
                {/* Table Footer */}
                <div className="px-4 py-3 flex items-center justify-between bg-zinc-50/50">
                    <Skeleton className="h-4 w-48 bg-zinc-100" />
                    <div className="flex gap-2">
                        <Skeleton className="h-8 w-20 bg-zinc-200" />
                        <Skeleton className="h-8 w-20 bg-zinc-200" />
                    </div>
                </div>
            </div>
        </div>
    );
}
