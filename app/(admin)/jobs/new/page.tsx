"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createJob } from "@/actions/job-actions";
import { Briefcase, ArrowLeft, Save, Plus, X, Loader2 } from "lucide-react";

export default function NewJobPage() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Form State
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [type, setType] = useState<"Full-time" | "Part-time" | "Contract" | "Remote" | "Internship">("Full-time");
  const [location, setLocation] = useState("Remote");
  const [deadline, setDeadline] = useState("");
  const [overview, setOverview] = useState("");

  // Bullet items state
  const [reqInput, setReqInput] = useState("");
  const [requirements, setRequirements] = useState<string[]>([]);
  const [respInput, setRespInput] = useState("");
  const [responsibilities, setResponsibilities] = useState<string[]>([]);

  // Auto slug generation
  useEffect(() => {
    const generatedSlug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
    setSlug(generatedSlug);
  }, [title]);

  const addRequirement = () => {
    const trimmed = reqInput.trim();
    if (trimmed && !requirements.includes(trimmed)) {
      setRequirements((prev) => [...prev, trimmed]);
      setReqInput("");
    }
  };

  const removeRequirement = (item: string) => {
    setRequirements((prev) => prev.filter((r) => r !== item));
  };

  const addResponsibility = () => {
    const trimmed = respInput.trim();
    if (trimmed && !responsibilities.includes(trimmed)) {
      setResponsibilities((prev) => [...prev, trimmed]);
      setRespInput("");
    }
  };

  const removeResponsibility = (item: string) => {
    setResponsibilities((prev) => prev.filter((r) => r !== item));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Job title is required.");
    if (!slug.trim()) return setError("Job slug is required.");
    if (!overview.trim()) return setError("Job overview description is required.");
    if (requirements.length === 0) return setError("Please add at least one candidate requirement.");
    if (responsibilities.length === 0) return setError("Please add at least one core responsibility.");

    setSaving(true);

    try {
      const response = await createJob({
        title,
        slug,
        type,
        location,
        deadline: deadline || undefined,
        overview,
        requirements,
        responsibilities,
        active: true,
      });

      if (!response.success) {
        throw new Error(response.error || "Failed to post job listing.");
      }

      router.push("/admin/jobs");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-8 max-w-4xl">
      {/* Title */}
      <div className="space-y-1">
        <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
          <Briefcase className="h-6 w-6 text-violet-500" />
          Post New Career Opening
        </h1>
        <p className="text-xs text-zinc-500">
          Publish a new job opening with full candidate criteria and requirements.
        </p>
      </div>

      {error && (
        <div className="p-4 bg-rose-955/20 border border-rose-900/40 rounded-xl text-xs font-semibold text-rose-500">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Core fields card */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-900/40 border border-zinc-850 rounded-3xl p-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">
              Job Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Senior Frontend Developer"
              className="w-full px-4 py-3 text-xs bg-zinc-950/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-200 transition-all duration-300"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">
              URL Slug
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="e.g. senior-frontend-developer"
              className="w-full px-4 py-3 text-xs bg-zinc-950/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-200 transition-all duration-300"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">
              Employment Type
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as any)}
              className="w-full px-4 py-3 text-xs bg-zinc-950/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-200 transition-all duration-300 cursor-pointer"
            >
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Remote">Remote</option>
              <option value="Internship">Internship</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">
              Work Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Remote, CA or San Francisco, CA"
              className="w-full px-4 py-3 text-xs bg-zinc-950/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-200 transition-all duration-300"
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">
              Application Deadline (Optional)
            </label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className="w-full px-4 py-3 text-xs bg-zinc-950/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-200 transition-all duration-300"
            />
          </div>
        </div>

        {/* Overview card */}
        <div className="space-y-2 bg-zinc-900/40 border border-zinc-850 rounded-3xl p-6">
          <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block mb-1">
            Job Position Overview
          </label>
          <textarea
            value={overview}
            onChange={(e) => setOverview(e.target.value)}
            rows={5}
            placeholder="Introduce the candidate to this position, team dynamic and key tasks..."
            className="w-full px-4 py-3 text-xs bg-zinc-950/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-200 transition-all duration-300 resize-none"
          />
        </div>

        {/* Requirements array list card */}
        <div className="space-y-4 bg-zinc-900/40 border border-zinc-850 rounded-3xl p-6">
          <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">
            Candidate Requirements
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={reqInput}
              onChange={(e) => setReqInput(e.target.value)}
              placeholder="e.g. 3+ years experience with React"
              className="flex-1 px-4 py-2.5 text-xs bg-zinc-950/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-205 transition-all duration-300"
            />
            <button
              type="button"
              onClick={addRequirement}
              className="px-4 py-2.5 bg-white text-zinc-955 hover:bg-zinc-100 rounded-xl flex items-center gap-1 text-xs font-bold transition-all duration-300 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </div>
          <div className="space-y-2 mt-4">
            {requirements.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-zinc-955/80 border border-zinc-800 rounded-xl text-xs"
              >
                <span className="text-zinc-300">{item}</span>
                <button
                  type="button"
                  onClick={() => removeRequirement(item)}
                  className="text-zinc-500 hover:text-rose-500 transition-colors p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Responsibilities list card */}
        <div className="space-y-4 bg-zinc-900/40 border border-zinc-850 rounded-3xl p-6">
          <label className="text-xs font-bold text-zinc-400 uppercase tracking-widest block">
            Core Responsibilities
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={respInput}
              onChange={(e) => setRespInput(e.target.value)}
              placeholder="e.g. Design and maintain responsive layouts"
              className="flex-1 px-4 py-2.5 text-xs bg-zinc-955/70 border border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-200 transition-all duration-300"
            />
            <button
              type="button"
              onClick={addResponsibility}
              className="px-4 py-2.5 bg-white text-zinc-955 hover:bg-zinc-100 rounded-xl flex items-center gap-1 text-xs font-bold transition-all duration-300 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add
            </button>
          </div>
          <div className="space-y-2 mt-4">
            {responsibilities.map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-zinc-955/80 border border-zinc-800 rounded-xl text-xs"
              >
                <span className="text-zinc-300">{item}</span>
                <button
                  type="button"
                  onClick={() => removeResponsibility(item)}
                  className="text-zinc-500 hover:text-rose-500 transition-colors p-1"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Form actions footer */}
        <div className="flex items-center justify-end gap-3 pt-6 border-t border-zinc-850">
          <button
            type="button"
            onClick={() => router.push("/admin/jobs")}
            className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-bold border border-zinc-800 hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer text-zinc-400 hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            Cancel
          </button>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-6 py-3 text-xs font-bold bg-violet-600 text-white hover:bg-violet-700 rounded-xl transition-all duration-350 shadow-md shadow-violet-500/10 hover:shadow-lg hover:shadow-violet-500/20 cursor-pointer disabled:bg-violet-850"
          >
            {saving ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Publishing Posting...
              </>
            ) : (
              <>
                <Save className="h-4 w-4" />
                Publish Position
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
