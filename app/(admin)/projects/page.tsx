import React from "react";
import Link from "next/link";
import { getProjects } from "../../../actions/project-actions";
import DataTable from "../../../components/admin/data-table";
import DeleteProjectButton from "../../../components/admin/delete-project-button";
import { FolderKanban, Plus, Edit, Sparkles, Image as ImageIcon } from "lucide-react";

export const revalidate = 0; // Live queries for management panels

export default async function AdminProjectsPage() {
  const response = await getProjects();
  const projects = response.success ? response.projects || [] : [];

  const columns = [
    {
      header: "Preview",
      accessor: (row: any) => (
        <div className="h-10 w-16 bg-zinc-800 rounded-lg overflow-hidden border border-zinc-800 flex items-center justify-center">
          {row.images && row.images[0] ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={row.images[0]}
              alt={row.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <ImageIcon className="h-4 w-4 text-zinc-650" />
          )}
        </div>
      ),
      className: "w-20",
    },
    {
      header: "Project Case Study",
      accessor: (row: any) => (
        <div className="space-y-0.5">
          <p className="font-bold text-white text-xs">{row.title}</p>
          <p className="text-[10px] text-zinc-550 truncate max-w-xs">{row.slug}</p>
        </div>
      ),
    },
    {
      header: "Client Name",
      accessor: "client",
    },
    {
      header: "Duration",
      accessor: "timeline",
    },
    {
      header: "Feature",
      accessor: (row: any) =>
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
      accessor: (row: any) => (
        <div className="flex items-center gap-2">
          <Link
            href={`/admin/projects/${row._id}/edit`}
            className="p-2 rounded-lg border border-zinc-800 hover:bg-zinc-850 text-zinc-500 hover:text-white transition-colors"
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
    <div className="space-y-8">
      {/* Head section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
            <FolderKanban className="h-6 w-6 text-violet-500" />
            Manage Portfolio
          </h1>
          <p className="text-xs text-zinc-500">
            Add, update, or remove portfolio case studies shown on your public agency pages.
          </p>
        </div>
        
        <Link
          href="/admin/projects/new"
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-all duration-350 cursor-pointer shadow-md"
        >
          <Plus className="h-4 w-4" />
          Add New Case Study
        </Link>
      </div>

      {/* Grid records */}
      <DataTable
        data={projects}
        columns={columns}
        searchField="title"
        searchPlaceholder="Search case studies by name..."
        emptyStateMessage="No portfolio case studies have been composed yet."
      />
    </div>
  );
}
