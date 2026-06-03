"use client";

import React, { useState } from "react";
import { updateCandidateNotes } from "../../actions/candidate-actions";
import { Loader2, Save, CheckCircle } from "lucide-react";

interface AdminNotesFormProps {
  candidateId: string;
  initialNotes: string;
}

export default function AdminNotesForm({
  candidateId,
  initialNotes,
}: AdminNotesFormProps) {
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    setSaved(false);
    try {
      const response = await updateCandidateNotes(candidateId, notes);
      if (!response.success) {
        throw new Error(response.error || "Failed to save notes.");
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (error: any) {
      alert(error.message || "Failed to save notes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-3">
      <textarea
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        rows={5}
        placeholder="Internal notes about this candidate — not visible to the applicant…"
        className="w-full border border-zinc-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black resize-none text-black placeholder:text-zinc-400"
      />
      <div className="flex items-center gap-3">
        <button
          onClick={handleSave}
          disabled={saving}
          className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50 cursor-pointer"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? "Saving…" : "Save Notes"}
        </button>
        {saved && (
          <span className="flex items-center gap-1 text-xs text-emerald-600 font-bold">
            <CheckCircle className="h-4 w-4" />
            Saved!
          </span>
        )}
      </div>
    </div>
  );
}
