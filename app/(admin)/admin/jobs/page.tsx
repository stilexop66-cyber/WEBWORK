import React from "react";
import Link from "next/link";
import { getJobs } from "@/actions/job-actions";
import JobsTable from "@/components/admin/jobs-table";
import { Briefcase, Plus } from "lucide-react";

export const revalidate = 0;

export default async function AdminJobsPage() {
  const response = await getJobs();
  const jobs = response.success ? response.jobs || [] : [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-violet-500" />
            Manage Careers
          </h1>
          <p className="text-xs text-zinc-500">
            Post, review, or delete career opportunities shown on your public job board.
          </p>
        </div>

        <Link
          href="/admin/jobs/new"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md"
        >
          <Plus className="h-4 w-4" />
          Post New Position
        </Link>
      </div>

      {/* Client component — columns defined inside, no function serialization */}
      <JobsTable jobs={jobs as any} />
    </div>
  );
}
