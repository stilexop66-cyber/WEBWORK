import React from "react";
import { getCandidates } from "@/actions/candidate-actions";
import CandidatesTable from "@/components/admin/candidates-table";
import { Users } from "lucide-react";

export const revalidate = 0;

export default async function AdminCandidatesPage() {
  const response = await getCandidates();
  const candidates = response.success ? response.candidates || [] : [];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Users className="h-6 w-6 text-violet-500" />
          Manage Applicants
        </h1>
        <p className="text-xs text-zinc-500">
          Inspect, evaluate, and update application statuses for all job seekers.
        </p>
      </div>

      {/* Client component — columns defined inside, no function serialization */}
      <CandidatesTable candidates={candidates as any} />
    </div>
  );
}
