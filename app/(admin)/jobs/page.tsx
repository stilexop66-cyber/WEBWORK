import React from "react";
import Link from "next/link";
import { getJobs } from "../../../actions/job-actions";
import DataTable from "../../../components/admin/data-table";
import DeleteJobButton from "../../../components/admin/delete-job-button";
import { Briefcase, Plus, Calendar, Pencil } from "lucide-react";

export const revalidate = 0; // Fresh loads for dashboards

export default async function AdminJobsPage() {
  const response = await getJobs();
  const jobs = response.success ? response.jobs || [] : [];

  const columns = [
    {
      header: "Position Title",
      accessor: (row: any) => (
        <div className="space-y-0.5">
          <p className="font-bold text-white text-xs">{row.title}</p>
          <p className="text-[10px] text-zinc-550 truncate max-w-xs">{row.slug}</p>
        </div>
      ),
    },
    {
      header: "Job Type",
      accessor: (row: any) => (
        <span className="inline-flex items-center text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-lg bg-zinc-800 text-zinc-400">
          {row.type}
        </span>
      ),
      className: "w-24",
    },
    {
      header: "Location",
      accessor: (row: any) => (
        <span className="inline-flex items-center text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-lg bg-violet-500/10 text-violet-400">
          {row.location}
        </span>
      ),
      className: "w-24",
    },
    {
      header: "Application Deadline",
      accessor: (row: any) => {
        if (!row.deadline) return <span className="text-zinc-650 text-xs">Open application</span>;
        return (
          <span className="inline-flex items-center gap-1.5 text-zinc-400 text-xs">
            <Calendar className="h-3.5 w-3.5 text-violet-500 flex-shrink-0" />
            {new Date(row.deadline).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        );
      },
      className: "w-44",
    },
    {
      header: "Listing Status",
      accessor: (row: any) =>
        row.active ? (
          <span className="inline-flex font-bold tracking-wider uppercase text-[8px] px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-450 border border-emerald-500/20">
            Open
          </span>
        ) : (
          <span className="inline-flex font-bold tracking-wider uppercase text-[8px] px-2 py-0.5 rounded-lg bg-zinc-800 text-zinc-550 border border-zinc-800">
            Closed
          </span>
        ),
      className: "w-24",
    },
    {
      header: "Operations",
      accessor: (row: any) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/jobs/${row._id}/edit`}
            className="p-2 rounded-lg border border-zinc-200 hover:bg-zinc-50 hover:border-black text-zinc-500 hover:text-black transition-colors"
            title="Edit Job Listing"
          >
            <Pencil className="h-4 w-4" />
          </Link>
          <DeleteJobButton jobId={row._id} jobTitle={row.title} />
        </div>
      ),
      className: "w-28",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Head section */}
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
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-violet-600 hover:bg-violet-750 text-white rounded-xl text-xs font-bold transition-all duration-350 cursor-pointer shadow-md"
        >
          <Plus className="h-4 w-4" />
          Post New Position
        </Link>
      </div>

      {/* Grid records */}
      <DataTable
        data={jobs}
        columns={columns}
        searchField="title"
        searchPlaceholder="Search careers by position..."
        emptyStateMessage="No career opportunities have been posted yet."
      />
    </div>
  );
}
