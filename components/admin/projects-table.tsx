"use client";

import React from "react";
import Link from "next/link";
import DataTable from "@/components/admin/data-table";
import DeleteProjectButton from "@/components/admin/delete-project-button";
import { Edit, Sparkles, Image as ImageIcon } from "lucide-react";

interface Project {
  _id: string;
  title: string;
  slug: string;
  client?: string;
  timeline?: string;
  featured?: boolean;
  images?: { cover?: string; thumbnail?: string };
}

interface ProjectsTableProps {
  projects: Project[];
}

export default function ProjectsTable({ projects }: ProjectsTableProps) {
  const columns = [
    {
      header: "Preview",
      accessor: (row: Project) => (
        <div className="h-10 w-16 bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 flex items-center justify-center">
          {row.images?.cover || row.images?.thumbnail ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={row.images.cover || row.images.thumbnail}
              alt={row.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon className="h-4 w-4 text-zinc-600" />
          )}
        </div>
      ),
      className: "w-20",
    },
    {
      header: "Project Case Study",
      accessor: (row: Project) => (
        <div className="space-y-0.5">
          <p className="font-bold text-white text-xs">{row.title}</p>
          <p className="text-[10px] text-zinc-500 truncate max-w-xs">{row.slug}</p>
        </div>
      ),
    },
    {
      header: "Client Name",
      accessor: (row: Project) => (
        <span className="text-zinc-400 text-xs">{row.client || "—"}</span>
      ),
    },
    {
      header: "Duration",
      accessor: (row: Project) => (
        <span className="text-zinc-400 text-xs">{row.timeline || "—"}</span>
      ),
    },
    {
      header: "Featured",
      accessor: (row: Project) =>
        row.featured ? (
          <span className="inline-flex items-center gap-1 font-bold text-[8px] tracking-wider uppercase px-2 py-0.5 rounded-lg bg-amber-500/10 text-amber-500 border border-amber-500/20">
            <Sparkles className="h-3 w-3" />
            Yes
          </span>
        ) : (
          <span className="text-zinc-600 text-[10px] font-semibold">No</span>
        ),
      className: "w-24",
    },
    {
      header: "Operations",
      accessor: (row: Project) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/projects/${row._id}/edit`}
            className="p-2 rounded-lg border border-zinc-800 hover:bg-zinc-900 text-zinc-500 hover:text-white transition-colors"
            title="Edit Case Study"
          >
            <Edit className="h-4 w-4" />
          </Link>
          <DeleteProjectButton projectId={row._id} projectTitle={row.title} />
        </div>
      ),
      className: "w-28",
    },
  ];

  return (
    <DataTable
      data={projects}
      columns={columns as any}
      searchField="title"
      searchPlaceholder="Search case studies by name..."
      emptyStateMessage="No portfolio case studies have been composed yet."
    />
  );
}
