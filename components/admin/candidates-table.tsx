"use client";

import React from "react";
import Link from "next/link";
import DataTable from "@/components/admin/data-table";
import { Eye, Mail, Phone } from "lucide-react";

interface Candidate {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  status: string;
  submittedAt: string;
  jobId?: { title?: string };
}

interface CandidatesTableProps {
  candidates: Candidate[];
}

const STATUS_STYLES: Record<string, string> = {
  Pending:     "bg-amber-500/10 text-amber-500 border-amber-500/20",
  Reviewing:   "bg-blue-500/10 text-blue-400 border-blue-500/20",
  Shortlisted: "bg-violet-500/10 text-violet-400 border-violet-500/20",
  Interviewed: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20",
  Offered:     "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Accepted:    "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  Rejected:    "bg-rose-500/10 text-rose-400 border-rose-500/20",
  Withdrawn:   "bg-zinc-800 text-zinc-500 border-zinc-700",
};

export default function CandidatesTable({ candidates }: CandidatesTableProps) {
  const columns = [
    {
      header: "Applicant",
      accessor: (row: Candidate) => (
        <div className="space-y-0.5">
          <p className="font-bold text-white text-xs">{row.name}</p>
          <span className="text-[10px] text-zinc-500 font-semibold">
            {new Date(row.submittedAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      ),
    },
    {
      header: "Applied For",
      accessor: (row: Candidate) => (
        <span className="font-bold text-xs text-violet-400">
          {row.jobId?.title || "Deleted Posting"}
        </span>
      ),
    },
    {
      header: "Contact",
      accessor: (row: Candidate) => (
        <div className="space-y-1 text-[10px] text-zinc-400">
          <div className="flex items-center gap-1.5">
            <Mail className="h-3.5 w-3.5 text-zinc-600 flex-shrink-0" />
            <a
              href={`mailto:${row.email}`}
              className="hover:underline hover:text-white truncate max-w-[180px]"
            >
              {row.email}
            </a>
          </div>
          {row.phone && (
            <div className="flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-zinc-600 flex-shrink-0" />
              <a href={`tel:${row.phone}`} className="hover:underline hover:text-white">
                {row.phone}
              </a>
            </div>
          )}
        </div>
      ),
    },
    {
      header: "Status",
      accessor: (row: Candidate) => (
        <span
          className={`inline-flex font-bold tracking-wider uppercase text-[8px] px-2 py-0.5 rounded-lg border ${
            STATUS_STYLES[row.status] || "bg-zinc-800 text-zinc-500 border-zinc-700"
          }`}
        >
          {row.status}
        </span>
      ),
      className: "w-28",
    },
    {
      header: "View",
      accessor: (row: Candidate) => (
        <Link
          href={`/admin/candidates/${row._id}`}
          className="inline-flex items-center gap-1 p-2 rounded-lg border border-zinc-800 hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
          title="Review Candidate"
        >
          <Eye className="h-4 w-4" />
        </Link>
      ),
      className: "w-16",
    },
  ];

  return (
    <DataTable
      data={candidates}
      columns={columns as any}
      searchField="name"
      searchPlaceholder="Search applicants by name..."
      emptyStateMessage="No candidate applications have been submitted yet."
    />
  );
}
