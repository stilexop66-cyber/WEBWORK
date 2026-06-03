"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteProject } from "../../actions/project-actions";
import { Trash2, Loader2 } from "lucide-react";

interface DeleteProjectButtonProps {
  projectId: string;
  projectTitle: string;
}

export default function DeleteProjectButton({
  projectId,
  projectTitle,
}: DeleteProjectButtonProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (confirm(`Are you sure you want to delete project case study: "${projectTitle}"?`)) {
      setDeleting(true);
      try {
        const response = await deleteProject(projectId);
        if (!response.success) {
          throw new Error(response.error || "Failed to delete project.");
        }
        router.refresh();
      } catch (error: any) {
        alert(error.message || "Failed to delete project.");
      } finally {
        setDeleting(false);
      }
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="p-2 rounded-lg border border-zinc-800 hover:bg-rose-950/20 hover:border-rose-900/50 text-zinc-500 hover:text-rose-400 transition-colors cursor-pointer disabled:opacity-50"
      title="Delete Project"
    >
      {deleting ? (
        <Loader2 className="h-4 w-4 animate-spin text-rose-500" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
    </button>
  );
}
