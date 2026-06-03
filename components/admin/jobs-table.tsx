"use client";

import React from "react";
import Link from "next/link";
import DataTable from "@/components/admin/data-table";
import DeleteJobButton from "@/components/admin/delete-job-button";
import { Calendar, Pencil } from "lucide-react";

interface Job {
  _id: string;
  title: string;
  slug: string;
  type?: string;
  location?: string;
  deadline?: string;
  active?: boolean;
}

interface JobsTableProps {
  jobs: Job[];
}

export default function JobsTable({ jobs }: JobsTableProps) {
  const columns = [
    {
      header: "Position Title",
      accessor: (row: Job) => (
        <div className="space-y-0.5">
          <p className="font-bold text-white text-xs">{row.title}</p>
          <p className="text-[10px] text-zinc-500 truncate max-w-xs">{row.slug}</p>
        </div>
      ),
    },
    {
      header: "Job Type",
      accessor: (row: Job) => (
        <span className="inline-flex items-center text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-lg bg-zinc-800 text-zinc-400">
          {row.type || "—"}
        </span>
      ),
      className: "w-28",
    },
    {
      header: "Location",
      accessor: (row: Job) => (
        <span className="inline-flex items-center text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 rounded-lg bg-violet-500/10 text-violet-400">
          {row.location || "—"}
        </span>
      ),
      className: "w-32",
    },
    {
      header: "Deadline",
      accessor: (row: Job) => {
        if (!row.deadline) {
          return <span className="text-zinc-600 text-xs">Open</span>;
        }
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
      header: "Status",
      accessor: (row: Job) =>
        row.active ? (
          <span className="inline-flex font-bold tracking-wider uppercase text-[8px] px-2 py-0.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            Open
          </span>
        ) : (
          <span className="inline-flex font-bold tracking-wider uppercase text-[8px] px-2 py-0.5 rounded-lg bg-zinc-800 text-zinc-500 border border-zinc-700">
            Closed
          </span>
        ),
      className: "w-24",
    },
    {
      header: "Operations",
      accessor: (row: Job) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/jobs/${row._id}/edit`}
            className="p-2 rounded-lg border border-zinc-800 hover:bg-zinc-900 text-zinc-500 hover:text-white transition-colors"
            title="Edit Job"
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
    <DataTable
      data={jobs}
      columns={columns as any}
      searchField="title"
      searchPlaceholder="Search positions by title..."
      emptyStateMessage="No career positions have been posted yet."
    />
  );
}
