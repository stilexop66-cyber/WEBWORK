import { Skeleton } from "@/components/ui/skeleton";

export default function AdminDashboardLoading() {
    return (
        <div className="flex-1 space-y-6 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <Skeleton className="h-10 w-48 bg-zinc-200" />
            </div>

            {/* Metrics Cards Skeleton */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="rounded-xl border bg-card text-card-foreground shadow p-6">
                        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <Skeleton className="h-4 w-24 bg-zinc-200" />
                            <Skeleton className="h-4 w-4 bg-zinc-200 rounded-full" />
                        </div>
                        <div>
                            <Skeleton className="h-8 w-16 bg-zinc-200 mt-2" />
                            <Skeleton className="h-3 w-32 bg-zinc-100 mt-2" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Charts/Tables Area Skeleton */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 rounded-xl border bg-card text-card-foreground shadow">
                    <div className="p-6 flex flex-col gap-6">
                        <Skeleton className="h-6 w-32 bg-zinc-200" />
                        <Skeleton className="h-[300px] w-full bg-zinc-100 rounded-md" />
                    </div>
                </div>
                <div className="col-span-3 rounded-xl border bg-card text-card-foreground shadow">
                    <div className="p-6 flex flex-col gap-6">
                        <Skeleton className="h-6 w-32 bg-zinc-200" />
                        <div className="space-y-8 mt-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="flex items-center">
                                    <Skeleton className="h-9 w-9 rounded-full bg-zinc-200" />
                                    <div className="ml-4 space-y-1">
                                        <Skeleton className="h-4 w-32 bg-zinc-200" />
                                        <Skeleton className="h-3 w-24 bg-zinc-100" />
                                    </div>
                                    <div className="ml-auto">
                                        <Skeleton className="h-4 w-12 bg-zinc-200" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
