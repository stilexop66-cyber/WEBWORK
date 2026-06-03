import React from "react";
import { notFound } from "next/navigation";
import { getProjectById } from "@/actions/project-actions";
import ProjectForm from "@/components/admin/project-form";
import { FolderKanban } from "lucide-react";

interface EditProjectPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditProjectPage({ params }: EditProjectPageProps) {
  const { id } = await params;
  const response = await getProjectById(id);

  if (!response.success || !response.project) {
    notFound();
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <FolderKanban className="h-6 w-6 text-violet-500" />
          Edit Case Study
        </h1>
        <p className="text-xs text-zinc-500">
          Update the details of your portfolio case study.
        </p>
      </div>
      
      <ProjectForm project={response.project} />
    </div>
  );
}
