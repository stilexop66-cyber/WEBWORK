"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { updateJob, createJob } from "../../actions/job-actions";
import { generateJobDetails } from "../../actions/ai-actions";
import type { JobPayload } from "../../actions/job-actions";
import { Plus, X, ArrowLeft, Loader2, Save, Sparkles } from "lucide-react";
import RichTextEditor from "../shared/RichTextEditor";

interface JobEditFormProps {
  job?: any;
}

function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .trim();
}

// ── Small reusable input/label styles ──────────────────────────────────────
const labelCls =
  "block text-xs font-bold uppercase tracking-wider text-zinc-500 mb-1.5";
const inputCls =
  "w-full border border-zinc-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black text-black placeholder:text-zinc-400 bg-white";
const selectCls =
  "w-full border border-zinc-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black text-black bg-white cursor-pointer";
const textareaCls =
  "w-full border border-zinc-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black text-black placeholder:text-zinc-400 bg-white resize-y";
const cardCls = "bg-white border border-zinc-200 rounded-2xl p-6 space-y-4";
const sectionTitle =
  "text-xs font-bold uppercase tracking-wider text-zinc-500 border-l-4 border-black pl-4";

// ── BulletListEditor ────────────────────────────────────────────────────────
function BulletListEditor({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (items: string[]) => void;
  placeholder?: string;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const val = draft.trim();
    if (!val) return;
    onChange([...items, val]);
    setDraft("");
  };

  const remove = (idx: number) => {
    onChange(items.filter((_, i) => i !== idx));
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      add();
    }
  };

  return (
    <div className="space-y-2">
      <label className={labelCls}>{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKey}
          placeholder={placeholder || `Add ${label.toLowerCase()} item…`}
          className={inputCls + " flex-1"}
        />
        <button
          type="button"
          onClick={add}
          className="px-4 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors flex-shrink-0"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      {items.length > 0 && (
        <ul className="space-y-1.5 mt-2">
          {items.map((item, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 bg-zinc-50 border border-zinc-200 rounded-xl px-4 py-2 text-sm text-black"
            >
              <span className="flex-1">{item}</span>
              <button
                type="button"
                onClick={() => remove(idx)}
                className="text-zinc-400 hover:text-red-500 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// ── TagInput ────────────────────────────────────────────────────────────────
function TagInput({
  label,
  tags,
  onChange,
}: {
  label: string;
  tags: string[];
  onChange: (tags: string[]) => void;
}) {
  const [draft, setDraft] = useState("");

  const add = () => {
    const val = draft.trim();
    if (!val || tags.includes(val)) return;
    onChange([...tags, val]);
    setDraft("");
  };

  const remove = (tag: string) => {
    onChange(tags.filter((t) => t !== tag));
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      add();
    }
  };

  return (
    <div className="space-y-2">
      <label className={labelCls}>{label}</label>
      <div className="flex gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Type a skill and press Enter…"
          className={inputCls + " flex-1"}
        />
        <button
          type="button"
          onClick={add}
          className="px-4 py-3 bg-black text-white rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors flex-shrink-0"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 px-3 py-1 bg-black text-white rounded-full text-xs font-bold"
            >
              {tag}
              <button
                type="button"
                onClick={() => remove(tag)}
                className="hover:text-zinc-300 transition-colors"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

// ── Toggle ───────────────────────────────────────────────────────────────────
function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (val: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-4 cursor-pointer py-1">
      <div>
        <p className="text-sm font-bold text-black">{label}</p>
        {description && (
          <p className="text-xs text-zinc-400">{description}</p>
        )}
      </div>
      <div
        className={`relative w-11 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${
          checked ? "bg-black" : "bg-zinc-200"
        }`}
        onClick={() => onChange(!checked)}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${
            checked ? "translate-x-5" : ""
          }`}
        />
      </div>
    </label>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────
export default function JobEditForm({ job }: JobEditFormProps) {
  const router = useRouter();
  const isEdit = !!job;
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  // Form state
  const [title, setTitle] = useState(job?.title || "");
  const [slug, setSlug] = useState(job?.slug || "");
  const [department, setDepartment] = useState(job?.department || "");
  const [type, setType] = useState<JobPayload["type"]>(
    job?.type || "Full-time"
  );
  const [experienceLevel, setExperienceLevel] = useState<
    JobPayload["experienceLevel"]
  >(job?.experienceLevel || "Mid");
  const [location, setLocation] = useState(job?.location || "");

  // Salary
  const [salaryMin, setSalaryMin] = useState(
    job?.salary?.min?.toString() || ""
  );
  const [salaryMax, setSalaryMax] = useState(
    job?.salary?.max?.toString() || ""
  );
  const [salaryCurrency, setSalaryCurrency] = useState(
    job?.salary?.currency || "USD"
  );
  const [salaryPeriod, setSalaryPeriod] = useState<
    "hourly" | "monthly" | "yearly"
  >(job?.salary?.period || "yearly");
  const [salaryDisclosed, setSalaryDisclosed] = useState<boolean>(
    job?.salary?.disclosed ?? true
  );

  const [deadline, setDeadline] = useState(
    job?.deadline
      ? new Date(job.deadline).toISOString().split("T")[0]
      : ""
  );
  const [startDate, setStartDate] = useState(job?.startDate || "");
  const [overview, setOverview] = useState(job?.overview || "");
  const [description, setDescription] = useState(job?.description || "");
  const [requirements, setRequirements] = useState<string[]>(
    job?.requirements || []
  );
  const [responsibilities, setResponsibilities] = useState<string[]>(
    job?.responsibilities || []
  );
  const [benefits, setBenefits] = useState<string[]>(job?.benefits || []);
  const [skills, setSkills] = useState<string[]>(job?.skills || []);
  const [active, setActive] = useState<boolean>(job?.active ?? true);
  const [featured, setFeatured] = useState<boolean>(job?.featured ?? false);

  // Auto-slug from title
  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!isEdit) {
      setSlug(slugify(val));
    }
  };

  const handleGenerateAI = async () => {
    if (!title.trim()) {
      setError("Please enter a Job Title first before generating.");
      return;
    }
    setError("");
    setGenerating(true);
    try {
      const res = await generateJobDetails({
        title,
        department,
        type: type || "",
        experienceLevel: experienceLevel || "",
        location
      });
      if (!res.success) {
        throw new Error(res.error || "Failed to generate AI content.");
      }
      
      const { data } = res;
      if (data.overview) setOverview(data.overview);
      if (data.description) setDescription(data.description);
      if (data.requirements?.length) setRequirements(data.requirements);
      if (data.responsibilities?.length) setResponsibilities(data.responsibilities);
      if (data.benefits?.length) setBenefits(data.benefits);
      if (data.skills?.length) setSkills(data.skills);
      
    } catch (err: any) {
      setError(err.message || "Something went wrong generating AI content.");
    } finally {
      setGenerating(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    try {
      const payload: JobPayload = {
        title,
        slug,
        department: department || undefined,
        type,
        experienceLevel,
        location,
        salary: {
          min: salaryMin ? Number(salaryMin) : undefined,
          max: salaryMax ? Number(salaryMax) : undefined,
          currency: salaryCurrency || undefined,
          period: salaryPeriod,
          disclosed: salaryDisclosed,
        },
        deadline: deadline || undefined,
        startDate: startDate || undefined,
        overview,
        description: description || undefined,
        requirements,
        responsibilities,
        benefits,
        skills,
        active,
        featured,
      };

      const response = isEdit && job
        ? await updateJob(job._id, payload)
        : await createJob(payload);
      if (!response.success) {
        throw new Error(response.error || "Failed to update job.");
      }
      router.push("/admin/jobs");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Failed to save changes.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-4xl">
      {/* Page header */}
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <Link
            href="/admin/jobs"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-black transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform" />
            Back to Jobs
          </Link>
          <h1 className="text-2xl font-black text-black tracking-tight">
            {isEdit ? "Edit Job Posting" : "Create New Job Posting"}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/jobs"
            className="px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-bold text-zinc-600 hover:border-black hover:text-black transition-colors"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3 rounded-xl font-medium">
          {error}
        </div>
      )}



      {/* Basic Info */}
      <div className={cardCls}>
        <h2 className={sectionTitle}>Basic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Title *</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="e.g. Senior Frontend Developer"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Slug *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="senior-frontend-developer"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Department</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="e.g. Engineering"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Location *</label>
            <input
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g. Remote, New York"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Job Type *</label>
            <select
              required
              value={type}
              onChange={(e) => setType(e.target.value as JobPayload["type"])}
              className={selectCls}
            >
              {["Full-time", "Part-time", "Contract", "Remote", "Internship"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Experience Level</label>
            <select
              value={experienceLevel}
              onChange={(e) =>
                setExperienceLevel(
                  e.target.value as JobPayload["experienceLevel"]
                )
              }
              className={selectCls}
            >
              {["Entry", "Mid", "Senior", "Lead", "Executive"].map((l) => (
                <option key={l} value={l}>{l}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Dates */}
      <div className={cardCls}>
        <h2 className={sectionTitle}>Dates</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelCls}>Application Deadline</label>
            <input
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Start Date</label>
            <input
              type="text"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              placeholder="e.g. Immediate, Q3 2025"
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* Salary */}
      <div className={cardCls}>
        <h2 className={sectionTitle}>Salary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className={labelCls}>Min</label>
            <input
              type="number"
              value={salaryMin}
              onChange={(e) => setSalaryMin(e.target.value)}
              placeholder="50000"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Max</label>
            <input
              type="number"
              value={salaryMax}
              onChange={(e) => setSalaryMax(e.target.value)}
              placeholder="80000"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Currency</label>
            <input
              type="text"
              value={salaryCurrency}
              onChange={(e) => setSalaryCurrency(e.target.value)}
              placeholder="USD"
              className={inputCls}
            />
          </div>
          <div>
            <label className={labelCls}>Period</label>
            <select
              value={salaryPeriod}
              onChange={(e) =>
                setSalaryPeriod(e.target.value as "hourly" | "monthly" | "yearly")
              }
              className={selectCls}
            >
              <option value="hourly">Hourly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>
        </div>
        <Toggle
          label="Salary Disclosed"
          description="Show salary range publicly on the job listing"
          checked={salaryDisclosed}
          onChange={setSalaryDisclosed}
        />
      </div>

      {/* AI Assistant Banner */}
      <div className="bg-violet-50/50 border border-violet-100 rounded-2xl p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-4 mt-8">
        <div>
          <h3 className="text-sm font-bold text-violet-900 flex items-center gap-2 mb-1">
            <Sparkles className="h-4 w-4 text-violet-600" />
            AI Content Generator
          </h3>
          <p className="text-xs text-violet-700/80">
            Clicking generate will read the information you provided above (Title, Department, Location, etc.) to automatically draft the entire job description below.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerateAI}
          disabled={generating || !title.trim()}
          className="inline-flex flex-shrink-0 items-center gap-2 bg-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-violet-700 transition-all shadow-sm disabled:opacity-50"
        >
          {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {generating ? "Drafting Content..." : "Auto-Generate Job Posting"}
        </button>
      </div>

      {/* Overview & Description */}
      <div className={cardCls}>
        <h2 className={sectionTitle}>Content</h2>
        <div className="space-y-2">
          <label className={labelCls}>Overview *</label>
          <RichTextEditor
            value={overview}
            onChange={setOverview}
            placeholder="Brief summary shown on the job board listing…"
          />
        </div>
        <div className="space-y-2 mt-6">
          <label className={labelCls}>Full Description</label>
          <RichTextEditor
            value={description}
            onChange={setDescription}
            placeholder="Detailed job description…"
          />
        </div>
      </div>

      {/* Lists */}
      <div className={cardCls}>
        <h2 className={sectionTitle}>Requirements & Responsibilities</h2>
        <BulletListEditor
          label="Requirements"
          items={requirements}
          onChange={setRequirements}
          placeholder="Add a requirement and press Enter…"
        />
        <BulletListEditor
          label="Responsibilities"
          items={responsibilities}
          onChange={setResponsibilities}
          placeholder="Add a responsibility and press Enter…"
        />
        <BulletListEditor
          label="Benefits"
          items={benefits}
          onChange={setBenefits}
          placeholder="Add a benefit and press Enter…"
        />
      </div>

      {/* Skills */}
      <div className={cardCls}>
        <h2 className={sectionTitle}>Skills</h2>
        <TagInput label="Required Skills" tags={skills} onChange={setSkills} />
      </div>

      {/* Toggles */}
      <div className={cardCls}>
        <h2 className={sectionTitle}>Listing Settings</h2>
        <div className="space-y-4 divide-y divide-zinc-100">
          <Toggle
            label="Active (Open for Applications)"
            description="When off, this job won't appear on the public board"
            checked={active}
            onChange={setActive}
          />
          <div className="pt-4">
            <Toggle
              label="Featured"
              description="Pin this job to the top of the board"
              checked={featured}
              onChange={setFeatured}
            />
          </div>
        </div>
      </div>

      {/* Bottom save */}
      <div className="flex items-center justify-end gap-3 pb-8">
        <Link
          href="/admin/jobs"
          className="px-4 py-2.5 border border-zinc-200 rounded-xl text-sm font-bold text-zinc-600 hover:border-black hover:text-black transition-colors"
        >
          Cancel
        </Link>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 bg-black text-white px-6 py-3 rounded-xl text-sm font-bold hover:bg-zinc-800 transition-colors disabled:opacity-50"
        >
          {saving ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Save className="h-4 w-4" />
          )}
          {saving ? "Saving…" : "Save Changes"}
        </button>
      </div>
    </form>
  );
}
