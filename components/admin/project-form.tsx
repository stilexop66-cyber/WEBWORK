"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import FileUploader from "../shared/FileUploader";
import RichTextEditor from "../shared/RichTextEditor";
import { createProject, updateProject, type ProjectPayload } from "../../actions/project-actions";
import { generateProjectDetails } from "../../actions/ai-actions";
import { Save, ArrowLeft, Loader2, Sparkles, X, Plus, Globe, Eye, EyeOff } from "lucide-react";

// ─── Props ──────────────────────────────────────────────────────────────────
interface ProjectFormProps {
  project?: {
    _id: string;
    title: string;
    slug: string;
    description: string;
    challenge?: string;
    solution?: string;
    results?: string;
    client?: string;
    clientWebsite?: string;
    industry?: string;
    serviceType: string;
    techStack: string[];
    timeline?: string;
    tagline?: string;
    images: {
      cover: string;
      thumbnail?: string;
      gallery?: string[];
    };
    tags?: string[];
    featured: boolean;
    published: boolean;
    liveUrl?: string;
    seo?: {
      metaTitle?: string;
      metaDescription?: string;
    };
  };
}

const SERVICE_TYPES = [
  "Website Design & Development",
  "E-Commerce Development",
  "Web Application Development",
  "SaaS Development",
  "Landing Page",
  "UI/UX Design",
  "Branding & Identity",
  "SEO & Performance",
  "API Integration",
  "Mobile App Development",
  "Other",
];

// ─── Component ───────────────────────────────────────────────────────────────
export default function ProjectForm({ project }: ProjectFormProps) {
  const router = useRouter();
  const isEdit = !!project;
  const [saving, setSaving] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState("");

  // ── Core fields ──
  const [title, setTitle] = useState(project?.title || "");
  const [slug, setSlug] = useState(project?.slug || "");
  const [tagline, setTagline] = useState(project?.tagline || "");
  const [serviceType, setServiceType] = useState(project?.serviceType || "");
  const [client, setClient] = useState(project?.client || "");
  const [clientWebsite, setClientWebsite] = useState(project?.clientWebsite || "");
  const [industry, setIndustry] = useState(project?.industry || "");
  const [timeline, setTimeline] = useState(project?.timeline || "");
  const [liveUrl, setLiveUrl] = useState(project?.liveUrl || "");

  // ── Content ──
  const [description, setDescription] = useState(project?.description || "");
  const [challenge, setChallenge] = useState(project?.challenge || "");
  const [solution, setSolution] = useState(project?.solution || "");
  const [results, setResults] = useState(project?.results || "");

  // ── Media ──
  const [coverImage, setCoverImage] = useState(project?.images?.cover || "");
  const [gallery, setGallery] = useState<string[]>(project?.images?.gallery || []);

  // ── Tech stack tags ──
  const [tagInput, setTagInput] = useState("");
  const [techStack, setTechStack] = useState<string[]>(project?.techStack || []);

  // ── Project tags ──
  const [projectTagInput, setProjectTagInput] = useState("");
  const [tags, setTags] = useState<string[]>(project?.tags || []);

  // ── Visibility ──
  const [featured, setFeatured] = useState(project?.featured || false);
  const [published, setPublished] = useState(project?.published || false);

  // ── SEO ──
  const [metaTitle, setMetaTitle] = useState(project?.seo?.metaTitle || "");
  const [metaDescription, setMetaDescription] = useState(project?.seo?.metaDescription || "");

  // Auto-generate slug from title (create mode only)
  useEffect(() => {
    if (!isEdit) {
      const generatedSlug = title
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");
      setSlug(generatedSlug);
    }
  }, [title, isEdit]);

  // ── Tech Stack helpers ──
  const addTech = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !techStack.includes(trimmed)) {
      setTechStack((prev) => [...prev, trimmed]);
      setTagInput("");
    }
  };
  const removeTech = (t: string) => setTechStack((prev) => prev.filter((x) => x !== t));

  // ── Tag helpers ──
  const addTag = () => {
    const trimmed = projectTagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags((prev) => [...prev, trimmed]);
      setProjectTagInput("");
    }
  };
  const removeTag = (t: string) => setTags((prev) => prev.filter((x) => x !== t));

  // ── Gallery helpers ──
  const addGalleryImage = (url: string) => {
    setGallery((prev) => [...prev, url]);
  };
  const removeGalleryImage = (url: string) => {
    setGallery((prev) => prev.filter((u) => u !== url));
  };

  // ── Auto Generate AI ──
  const handleGenerateAI = async () => {
    if (!title.trim()) {
      setError("Please enter a Project Title first before generating.");
      return;
    }
    setError("");
    setGenerating(true);
    try {
      const res = await generateProjectDetails({
        title,
        serviceType,
        client,
        industry,
        timeline,
        tags,
        techStack,
        liveUrl
      });
      if (!res.success) {
        throw new Error(res.error || "Failed to generate AI content.");
      }
      
      const { data } = res;
      if (data.tagline) setTagline(data.tagline);
      if (data.description) setDescription(data.description);
      if (data.challenge) setChallenge(data.challenge);
      if (data.solution) setSolution(data.solution);
      if (data.results) setResults(data.results);
      if (data.techStack?.length) setTechStack(data.techStack);
      if (data.metaTitle) setMetaTitle(data.metaTitle);
      if (data.metaDescription) setMetaDescription(data.metaDescription);
      
    } catch (err: any) {
      setError(err.message || "Something went wrong generating AI content.");
    } finally {
      setGenerating(false);
    }
  };

  // ── Submit ──────────────────────────────────────────────────────────────
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!title.trim()) return setError("Title is required.");
    if (!slug.trim()) return setError("Slug is required.");
    if (!serviceType) return setError("Please select a service type.");
    if (!description.trim() || description === "<p></p>" || description === "<br>") {
      return setError("A project description is required.");
    }
    if (!coverImage) return setError("Please upload a cover image.");

    setSaving(true);

    try {
      const payload: ProjectPayload = {
        title,
        slug,
        client,
        clientWebsite,
        industry,
        serviceType,
        techStack,
        timeline,
        tagline,
        description,
        challenge,
        solution,
        results,
        images: {
          cover: coverImage,
          thumbnail: coverImage, // use cover as thumbnail fallback
          gallery,
        },
        tags,
        featured,
        published,
        liveUrl,
        seo: {
          metaTitle: metaTitle || `${title} | WebWorks Studio`,
          metaDescription: metaDescription || tagline,
        },
      };

      const response = isEdit && project
        ? await updateProject(project._id, payload)
        : await createProject(payload);

      if (!response.success) {
        throw new Error(response.error || "Failed to save project.");
      }

      router.push("/admin/projects");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSaving(false);
    }
  };

  // ─── UI ────────────────────────────────────────────────────────────────────
  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-4xl">
      {error && (
        <div className="p-4 bg-rose-50 dark:bg-rose-950/20 border border-rose-100 dark:border-rose-900/40 rounded-xl text-xs font-semibold text-rose-500">
          {error}
        </div>
      )}



      {/* ── Core Info ── */}
      <section className="bg-white/40 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 rounded-3xl p-6 space-y-5">
        <h3 className="text-xs font-black uppercase tracking-widest text-violet-500">Project Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Title */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
              Project Title <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. LuxeCart E-Commerce Platform"
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
            />
          </div>

          {/* Slug */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
              URL Slug <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ""))}
              placeholder="luxecart-ecommerce"
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all font-mono"
            />
          </div>

          {/* Service Type */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
              Service Type <span className="text-rose-500">*</span>
            </label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
            >
              <option value="">Select service type...</option>
              {SERVICE_TYPES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>

          {/* Timeline */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
              Timeline / Duration
            </label>
            <input
              type="text"
              value={timeline}
              onChange={(e) => setTimeline(e.target.value)}
              placeholder="e.g. 42 Days"
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
            />
          </div>

          {/* Client Name */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Client Name</label>
            <input
              type="text"
              value={client}
              onChange={(e) => setClient(e.target.value)}
              placeholder="e.g. LuxeCart Inc."
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
            />
          </div>

          {/* Industry */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Industry</label>
            <input
              type="text"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="e.g. Retail / E-Commerce"
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
            />
          </div>

          {/* Tagline */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">
              Tagline <span className="text-zinc-400 normal-case font-normal">(short punchy line shown on cards)</span>
            </label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="e.g. Zero-to-launch premium shopping experience with 4s load times."
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
            />
          </div>

          {/* Live URL */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5 text-violet-500" /> Live URL
            </label>
            <input
              type="url"
              value={liveUrl}
              onChange={(e) => setLiveUrl(e.target.value)}
              placeholder="https://client-website.com"
              className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
            />
          </div>
        </div>
      </section>

      {/* ── Visibility Toggles ── */}
      <section className="bg-white/40 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 rounded-2xl p-5 space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-violet-500">Visibility</h3>
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Published */}
          <div className="flex items-center justify-between flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3">
            <div>
              <p className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                {published ? <Eye className="h-4 w-4 text-emerald-500" /> : <EyeOff className="h-4 w-4 text-zinc-500" />}
                {published ? "Published" : "Draft"}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">{published ? "Visible on public portfolio" : "Hidden from public"}</p>
            </div>
            <button
              type="button"
              onClick={() => setPublished(!published)}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${published ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-800"}`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ${published ? "translate-x-5" : "translate-x-0"}`} />
            </button>
          </div>

          {/* Featured */}
          <div className="flex items-center justify-between flex-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl px-4 py-3">
            <div>
              <p className="text-sm font-bold text-zinc-900 dark:text-white flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-amber-500" />
                {featured ? "Featured" : "Standard"}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">{featured ? "Shown in homepage spotlight" : "Regular portfolio listing"}</p>
            </div>
            <button
              type="button"
              onClick={() => setFeatured(!featured)}
              className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ${featured ? "bg-amber-500" : "bg-zinc-200 dark:bg-zinc-800"}`}
            >
              <span className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ${featured ? "translate-x-5" : "translate-x-0"}`} />
            </button>
          </div>
        </div>
      </section>

      {/* ── Cover Image ── */}
      <section className="bg-white/40 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 rounded-3xl p-6 space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-violet-500">
          Cover Image <span className="text-rose-500">*</span>
        </h3>
        <FileUploader
          onUploadComplete={(url) => setCoverImage(url)}
          accept="image/*"
          label="Upload project cover / hero image"
          previewUrl={coverImage}
        />
      </section>

      {/* ── Gallery ── */}
      <section className="bg-white/40 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 rounded-3xl p-6 space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-violet-500">Gallery Images <span className="text-zinc-400 normal-case font-normal">(optional)</span></h3>
        <p className="text-xs text-zinc-400">Upload additional screenshots and mockups for the case study page.</p>
        <FileUploader
          onUploadComplete={(url) => addGalleryImage(url)}
          accept="image/*"
          label="Upload gallery image"
        />
        {gallery.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mt-3">
            {gallery.map((url, i) => (
              <div key={i} className="relative group rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={url} alt={`Gallery ${i + 1}`} className="w-full h-24 object-cover" />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(url)}
                  className="absolute top-1 right-1 bg-rose-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Tech Stack ── */}
      <section className="bg-white/40 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 rounded-3xl p-6 space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-violet-500">Tech Stack</h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTech(); } }}
            placeholder="e.g. Next.js, Tailwind CSS"
            className="flex-1 px-4 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
          />
          <button
            type="button"
            onClick={addTech}
            className="px-4 py-2.5 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 rounded-xl hover:bg-zinc-800 flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {techStack.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-xl bg-violet-50 dark:bg-violet-950/20 text-violet-600 dark:text-violet-400 border border-violet-100 dark:border-violet-900/40">
              {tag}
              <button type="button" onClick={() => removeTech(tag)} className="hover:text-rose-500 transition-colors p-0.5">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* ── Project Tags ── */}
      <section className="bg-white/40 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 rounded-3xl p-6 space-y-4">
        <h3 className="text-xs font-black uppercase tracking-widest text-violet-500">Tags <span className="text-zinc-400 normal-case font-normal">(for filtering)</span></h3>
        <div className="flex gap-2">
          <input
            type="text"
            value={projectTagInput}
            onChange={(e) => setProjectTagInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTag(); } }}
            placeholder="e.g. E-Commerce, SaaS, Animation"
            className="flex-1 px-4 py-2.5 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
          />
          <button type="button" onClick={addTag} className="px-4 py-2.5 bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 rounded-xl hover:bg-zinc-800 flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer">
            <Plus className="h-4 w-4" />Add
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span key={tag} className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-xl bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/40">
              {tag}
              <button type="button" onClick={() => removeTag(tag)} className="hover:text-rose-500 transition-colors p-0.5">
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
        </div>
      </section>

      {/* AI Assistant Banner */}
      <div className="bg-violet-50/50 dark:bg-violet-950/20 border border-violet-100 dark:border-violet-900/40 rounded-3xl p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-8 mb-4">
        <div>
          <h3 className="text-sm font-bold text-violet-900 dark:text-violet-100 flex items-center gap-2 mb-1">
            <Sparkles className="h-4 w-4 text-violet-600 dark:text-violet-400" />
            AI Content Generator
          </h3>
          <p className="text-xs text-violet-700/80 dark:text-violet-300/80">
            Clicking generate will read the information you provided above (Title, Client, URL, Tech Stack) to automatically write a professional case study and SEO metadata below.
          </p>
        </div>
        <button
          type="button"
          onClick={handleGenerateAI}
          disabled={generating || !title.trim()}
          className="inline-flex flex-shrink-0 items-center gap-2 bg-violet-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-violet-700 transition-all shadow-sm disabled:opacity-50"
        >
          {generating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
          {generating ? "Drafting Content..." : "Auto-Generate Case Study"}
        </button>
      </div>

      {/* ── Description (Rich Text) ── */}
      <section className="space-y-2">
        <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider block mb-1">
          Project Overview / Description <span className="text-rose-500">*</span>
        </label>
        <RichTextEditor value={description} onChange={setDescription} placeholder="Describe the project, scope, approach, and key deliverables..." />
      </section>

      {/* ── Challenge / Solution / Results ── */}
      <section className="space-y-6">
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider block mb-1">
            The Challenge <span className="text-zinc-400 normal-case font-normal">(problem statement)</span>
          </label>
          <RichTextEditor value={challenge} onChange={setChallenge} placeholder="What problem did the client face?" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider block mb-1">
            Our Solution <span className="text-zinc-400 normal-case font-normal">(what was built)</span>
          </label>
          <RichTextEditor value={solution} onChange={setSolution} placeholder="How did you solve it? What was built?" />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider block mb-1">
            Results & Impact <span className="text-zinc-400 normal-case font-normal">(measurable outcomes)</span>
          </label>
          <RichTextEditor value={results} onChange={setResults} placeholder="What were the outcomes? Include metrics if possible." />
        </div>
      </section>

      {/* ── SEO ── */}
      <section className="bg-white/40 dark:bg-zinc-900/10 border border-zinc-200 dark:border-zinc-900 rounded-3xl p-6 space-y-5">
        <h3 className="text-xs font-black uppercase tracking-widest text-violet-500">SEO Settings</h3>
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Meta Title</label>
          <input
            type="text"
            value={metaTitle}
            onChange={(e) => setMetaTitle(e.target.value)}
            placeholder={`${title || "Project Title"} | WebWorks Studio`}
            className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all"
          />
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Meta Description</label>
          <textarea
            value={metaDescription}
            onChange={(e) => setMetaDescription(e.target.value)}
            placeholder="A brief description of this project for search engines (150–160 characters ideal)."
            rows={3}
            className="w-full px-4 py-3 text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-500/25 focus:border-violet-500 text-zinc-800 dark:text-zinc-300 transition-all resize-none"
          />
          <p className="text-xs text-zinc-400">{metaDescription.length} / 160 characters</p>
        </div>
      </section>

      {/* ── Actions ── */}
      <div className="flex items-center justify-end gap-3 pt-6 border-t border-zinc-100 dark:border-zinc-900">
        <button
          type="button"
          onClick={() => router.push("/admin/projects")}
          className="inline-flex items-center gap-1.5 px-5 py-3 text-xs font-bold border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-900 rounded-xl transition-colors cursor-pointer text-zinc-700 dark:text-zinc-300"
        >
          <ArrowLeft className="h-4 w-4" />
          Cancel
        </button>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-1.5 px-6 py-3 text-xs font-bold bg-violet-600 text-white hover:bg-violet-700 rounded-xl transition-all shadow-md shadow-violet-500/10 hover:shadow-lg hover:shadow-violet-500/20 cursor-pointer disabled:opacity-60"
        >
          {saving ? (
            <><Loader2 className="h-4 w-4 animate-spin" />Saving...</>
          ) : (
            <><Save className="h-4 w-4" />Save Case Study</>
          )}
        </button>
      </div>
    </form>
  );
}
