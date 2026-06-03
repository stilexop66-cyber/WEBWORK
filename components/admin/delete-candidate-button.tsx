"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { deleteCandidate } from "../../actions/candidate-actions";
import { Trash2, Loader2 } from "lucide-react";

interface DeleteCandidateButtonProps {
  candidateId: string;
  candidateName: string;
}

export default function DeleteCandidateButton({
  candidateId,
  candidateName,
}: DeleteCandidateButtonProps) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async (e: React.MouseEvent) => {
    e.preventDefault();
    if (
      !confirm(
        `Are you sure you want to permanently delete the application from "${candidateName}"? This action cannot be undone.`
      )
    ) {
      return;
    }

    setDeleting(true);
    try {
      const response = await deleteCandidate(candidateId);
      if (!response.success) {
        throw new Error(response.error || "Failed to delete candidate.");
      }
      router.push("/admin/candidates");
    } catch (error: any) {
      alert(error.message || "Failed to delete candidate.");
      setDeleting(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="inline-flex items-center gap-2 px-4 py-2 bg-white text-red-500 border border-red-200 rounded-xl text-sm font-bold hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-50"
      title="Delete candidate application"
    >
      {deleting ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Trash2 className="h-4 w-4" />
      )}
      {deleting ? "Deleting…" : "Delete"}
    </button>
  );
}
