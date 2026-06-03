import React from "react";
import Link from "next/link";
import { getProjects } from "@/actions/project-actions";
import ProjectsTable from "@/components/admin/projects-table";
import { FolderKanban, Plus } from "lucide-react";

export const revalidate = 0;

export default async function AdminProjectsPage() {
  const response = await getProjects();
  const projects = response.success ? response.projects || [] : [];

  return (
    <div className="space-y-8">
      {/* Header */}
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
          className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md"
        >
          <Plus className="h-4 w-4" />
          Add New Case Study
        </Link>
      </div>

      {/* Client component — columns defined inside, no function serialization */}
      <ProjectsTable projects={projects as any} />
    </div>
  );
}
