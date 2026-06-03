"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { updateCandidateStatus } from "../../actions/candidate-actions";
import type { CandidateStatus } from "../../actions/candidate-actions";
import { Loader2, CheckCircle } from "lucide-react";

interface CandidateStatusSelectProps {
  candidateId: string;
  initialStatus: CandidateStatus;
}

const STATUS_STYLES: Record<CandidateStatus, string> = {
  Pending:     "border-amber-300 text-amber-700 bg-amber-50",
  Reviewing:   "border-blue-300 text-blue-700 bg-blue-50",
  Shortlisted: "border-violet-300 text-violet-700 bg-violet-50",
  Interviewed: "border-indigo-300 text-indigo-700 bg-indigo-50",
  Offered:     "border-cyan-300 text-cyan-700 bg-cyan-50",
  Accepted:    "border-emerald-300 text-emerald-700 bg-emerald-50",
  Rejected:    "border-red-300 text-red-700 bg-red-50",
  Withdrawn:   "border-zinc-300 text-zinc-500 bg-zinc-50",
};

const ALL_STATUSES: CandidateStatus[] = [
  "Pending",
  "Reviewing",
  "Shortlisted",
  "Interviewed",
  "Offered",
  "Accepted",
  "Rejected",
  "Withdrawn",
];

export default function CandidateStatusSelect({
  candidateId,
  initialStatus,
}: CandidateStatusSelectProps) {
  const router = useRouter();
  const [status, setStatus] = useState<CandidateStatus>(initialStatus);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextStatus = e.target.value as CandidateStatus;
    setLoading(true);
    setSaved(false);

    try {
      const response = await updateCandidateStatus(candidateId, nextStatus);
      if (!response.success) {
        throw new Error(response.error || "Failed to update candidate status.");
      }
      setStatus(nextStatus);
      setSaved(true);
      router.refresh();
      setTimeout(() => setSaved(false), 3000);
    } catch (error: any) {
      alert(error.message || "Failed to update candidate status.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-3">
      <div className="relative">
        <select
          value={status}
          onChange={handleChange}
          disabled={loading}
          className={`px-4 py-2.5 pr-8 text-xs font-bold uppercase tracking-wider border rounded-xl focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all cursor-pointer ${STATUS_STYLES[status]}`}
        >
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {loading && (
        <Loader2 className="h-4 w-4 text-black animate-spin flex-shrink-0" />
      )}
      {saved && (
        <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold uppercase flex-shrink-0">
          <CheckCircle className="h-3.5 w-3.5" />
          Updated
        </span>
      )}
    </div>
  );
}
