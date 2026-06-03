import React from "react";
import ProjectForm from "../../../../components/admin/project-form";
import { FolderKanban } from "lucide-react";

export default function NewProjectPage() {
  return (
    <div className="space-y-8">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <FolderKanban className="h-6 w-6 text-violet-500" />
          Add New Case Study
        </h1>
        <p className="text-xs text-zinc-500">
          Create a visually stunning case study to display in your public portfolio.
        </p>
      </div>

      {/* Editor Panel Form */}
      <ProjectForm />
    </div>
  );
}
