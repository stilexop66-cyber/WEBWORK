"use client";

import React, { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Search, CheckCircle2, Loader2, X, FileText, AlertCircle, Camera, Clock, Trophy } from "lucide-react";
import { submitApplication } from "@/actions/candidate-actions";
import { getJobBySlug } from "@/actions/job-actions";

// ─── Props ──────────────────────────────────────────────────────────────────
interface JobApplicationFormProps {
  jobSlug: string;
}

// ─── Smart Status Banner ─────────────────────────────────────────────────────
// Detects the TYPE of message from the server and renders the appropriate
// visual — not every block is an "error". Shortlisted ≠ red error box.
function SubmitStatusBanner({ message }: { message: string }) {
  if (!message) return null;

  // ── Detect message category by matching known server strings ──
  const isInReview    = message.includes("under review") || message.includes("being reviewed");
  const isShortlisted = message.includes("shortlisted");
  const isInterviewed = message.includes("interview process");
  const isOffered     = message.includes("offer has already");
  const isAccepted    = message.includes("already accepted");
  const isRateLimit   = message.includes("maximum of") || message.includes("apply again after");

  // ── Positive / pipeline statuses → celebratory yellow/green banner ──
  if (isShortlisted || isOffered || isAccepted) {
    return (
      <div className="mb-8 p-6 bg-[#ccff00] border-l-4 border-black flex items-start gap-4">
        <Trophy className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-test-national font-black text-base uppercase tracking-wide text-black mb-1">
            {isAccepted ? "Offer Accepted" : isOffered ? "Offer Extended" : "You're Shortlisted!"}
          </p>
          <p className="font-tenor-sans text-[15px] text-black/80 leading-relaxed">{message}</p>
          <p className="font-tenor-sans text-[13px] text-black/60 mt-2">
            Questions? Email us at{" "}
            <a href="mailto:webworksstudio986@gmail.com" className="underline font-semibold">
              webworksstudio986@gmail.com
            </a>
          </p>
        </div>
      </div>
    );
  }

  // ── In-pipeline statuses → calm informational blue/neutral banner ──
  if (isInReview || isInterviewed) {
    return (
      <div className="mb-8 p-6 bg-zinc-50 border border-zinc-200 border-l-4 border-l-black flex items-start gap-4">
        <Clock className="w-6 h-6 text-black flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-test-national font-black text-base uppercase tracking-wide text-black mb-1">
            {isInterviewed ? "Interview In Progress" : "Application Under Review"}
          </p>
          <p className="font-tenor-sans text-[15px] text-zinc-700 leading-relaxed">{message}</p>
          <p className="font-tenor-sans text-[13px] text-zinc-500 mt-2">
            Need to reach us?{" "}
            <a href="mailto:webworksstudio986@gmail.com" className="underline font-semibold text-black">
              webworksstudio986@gmail.com
            </a>
          </p>
        </div>
      </div>
    );
  }

  // ── Rate limit → orange warning banner with exact reset time ──
  if (isRateLimit) {
    return (
      <div className="mb-8 p-6 bg-orange-50 border border-orange-200 border-l-4 border-l-orange-500 flex items-start gap-4">
        <Clock className="w-6 h-6 text-orange-500 flex-shrink-0 mt-0.5" />
        <div>
          <p className="font-test-national font-black text-base uppercase tracking-wide text-orange-700 mb-1">
            Too Many Submissions
          </p>
          <p className="font-tenor-sans text-[15px] text-orange-700 leading-relaxed">{message}</p>
          <p className="font-tenor-sans text-[13px] text-orange-500 mt-2">
            This limit protects against spam. Your previous attempts were <strong>not counted</strong> against you.
          </p>
        </div>
      </div>
    );
  }

  // ── True errors → red error banner ──
  return (
    <div className="mb-8 p-6 bg-red-50 border border-red-200 border-l-4 border-l-red-500 flex items-start gap-4">
      <AlertCircle className="w-6 h-6 text-red-500 flex-shrink-0 mt-0.5" />
      <div>
        <p className="font-test-national font-black text-base uppercase tracking-wide text-red-700 mb-1">
          Submission Failed
        </p>
        <p className="font-tenor-sans text-[15px] text-red-700 leading-relaxed">{message}</p>
        <p className="font-tenor-sans text-[13px] text-red-500 mt-2">
          If this keeps happening, email us at{" "}
          <a href="mailto:webworksstudio986@gmail.com" className="underline font-semibold">
            webworksstudio986@gmail.com
          </a>
        </p>
      </div>
    </div>
  );
}


// ─── File Upload Hook ────────────────────────────────────────────────────────
function useFileUpload(expectedType?: "image" | "document") {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  const [error, setError] = useState<string>("");
  const [isDragging, setIsDragging] = useState(false);

  const upload = useCallback(async (selectedFile: File) => {
    setError("");

    // ── Frontend File Validation ──
    if (expectedType === "image") {
      if (!selectedFile.type.startsWith("image/")) {
        setError(`Please select a valid image file. You selected a ${selectedFile.type || 'document'}.`);
        return;
      }
    } else if (expectedType === "document") {
      const allowedDocTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
      ];
      if (!allowedDocTypes.includes(selectedFile.type)) {
        setError(`Please select a valid document (PDF, DOC, DOCX). You selected a ${selectedFile.type || 'different format'}.`);
        return;
      }
    }

    setFile(selectedFile);
    setUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", selectedFile);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
        headers: {
          "x-upload-source": "apply",
        },
      });

      let data;
      try {
        data = await res.json();
      } catch (parseErr) {
        if (!res.ok) {
          if (res.status === 413) throw new Error("File is too large. Maximum allowed size is 2 MB.");
          throw new Error(`Upload failed with status ${res.status}`);
        }
        throw new Error("Invalid response from server.");
      }

      if (!res.ok || !data?.success) {
        throw new Error(data?.error || "Upload failed. Please try again.");
      }

      setUploadedUrl(data.url);
    } catch (err: any) {
      setError(err.message || "Upload failed.");
      setFile(null);
    } finally {
      setUploading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setFile(null);
    setUploadedUrl("");
    setError("");
  }, []);

  return { file, uploading, uploadedUrl, error, isDragging, setIsDragging, upload, clear };
}

// ─── Generic File Drag & Drop Zone ──────────────────────────────────────────
function FileDragDropZone({
  onFileSelected,
  uploading,
  uploadedUrl,
  uploadedFile,
  error,
  isDragging,
  setIsDragging,
  onClear,
  accept,
  label,
  formatsLabel,
  icon: Icon = FileText,
}: {
  onFileSelected: (file: File) => void;
  uploading: boolean;
  uploadedUrl: string;
  uploadedFile: File | null;
  error: string;
  isDragging: boolean;
  setIsDragging: (v: boolean) => void;
  onClear: () => void;
  accept: string;
  label: string;
  formatsLabel: string;
  icon?: any;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (dropped) onFileSelected(dropped);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => setIsDragging(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) onFileSelected(selected);
    e.target.value = "";
  };

  if (uploadedUrl && uploadedFile) {
    return (
      <div className="w-full bg-white shadow-[0_4px_30px_rgba(0,0,0,0.06)] py-10 px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#ccff00] flex items-center justify-center flex-shrink-0">
            <Icon className="w-6 h-6 text-black" />
          </div>
          <div>
            <p className="font-test-national font-black text-base uppercase tracking-wider text-black">
              {uploadedFile.name}
            </p>
            <p className="font-jetbrains-mono text-[12px] text-[#888] tracking-widest uppercase mt-0.5">
              {(uploadedFile.size / 1024).toFixed(0)} KB · Uploaded ✓
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClear}
          className="p-2 hover:bg-zinc-100 transition-colors rounded"
        >
          <X className="w-5 h-5 text-zinc-500" />
        </button>
      </div>
    );
  }

  if (uploading) {
    return (
      <div className="w-full bg-white shadow-[0_4px_30px_rgba(0,0,0,0.04)] py-16 flex flex-col items-center justify-center gap-4">
        <Loader2 className="w-10 h-10 text-black animate-spin" />
        <p className="font-tenor-sans text-[17px] text-[#555]">Uploading...</p>
      </div>
    );
  }

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`w-full bg-white py-16 flex flex-col items-center justify-center gap-5 cursor-pointer transition-all
          ${isDragging
            ? "shadow-[0_4px_30px_rgba(204,255,0,0.3)] outline outline-2 outline-[#ccff00]"
            : "shadow-[0_4px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_4px_30px_rgba(0,0,0,0.07)]"
          }`}
      >
        <svg width="68" height="68" viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-black mb-1">
          <path d="M 21 44 C 11.5 44 8 36.5 8 30 C 8 23.5 13.5 17.5 20.5 17.5 C 23.5 10 32 7 40 8.5 C 48 10 54.5 16.5 55 24 C 61.5 25.5 64 31 63 37 C 62 43 56.5 45 51 44" />
          <circle cx="32" cy="38" r="11" />
          <path d="M 32 44 L 32 32 M 28 36 L 32 32 L 36 36" />
        </svg>

        <div className="text-center flex flex-col gap-3">
          <p className="font-tenor-sans text-xl sm:text-2xl text-[#555555] mb-1">
            {isDragging ? "Drop your file here" : label}
          </p>
          <p className="font-jetbrains-mono text-[13px] text-[#888888] leading-relaxed tracking-widest uppercase">
            {formatsLabel}<br />
            Maximum file size: 2 MB
          </p>
        </div>

        <div className="bg-[#ccff00] text-black flex items-center gap-2 px-6 py-2.5 rounded-full mt-2 hover:scale-105 transition-transform shadow-sm">
          <Search className="w-4 h-4" />
          <span className="font-test-national font-black text-xs tracking-widest uppercase">Browse File</span>
        </div>
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />

      {error && (
        <div className="mt-3 flex items-start gap-2 text-red-600">
          <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
          <p className="font-tenor-sans text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}

// ─── Select Wrapper ───────────────────────────────────────────────────────────
function SelectWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
        <svg className="w-4 h-4 text-zinc-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

// ─── Field Error ─────────────────────────────────────────────────────────────
function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p className="flex items-center gap-1.5 text-red-500 font-tenor-sans text-sm mt-1">
      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
      {message}
    </p>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function JobApplicationForm({ jobSlug }: JobApplicationFormProps) {
  const router = useRouter();

  // ── Form state ──
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [location, setLocation] = useState("");
  const [employmentStatus, setEmploymentStatus] = useState("");
  const [openToFullTime, setOpenToFullTime] = useState("");
  const [whyJoin, setWhyJoin] = useState("");
  const [commSkill, setCommSkill] = useState("");
  const [hasLaptop, setHasLaptop] = useState("");
  const [priorExperience, setPriorExperience] = useState("");
  const [clientPlan, setClientPlan] = useState("");

  // ── Uploads ──
  const photoUpload = useFileUpload("image");
  const resumeUpload = useFileUpload("document");

  // ── Submission state ──
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const bannerRef = useRef<HTMLDivElement>(null); // auto-scroll to banner on any status message

  // ── Field-level errors ──
  const [errors, setErrors] = useState<Record<string, string>>({});

  // ── Validate ──
  const validate = () => {
    const e: Record<string, string> = {};
    if (!firstName.trim()) e.firstName = "First name is required.";
    if (!lastName.trim()) e.lastName = "Last name is required.";
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) e.email = "A valid email is required.";
    if (!phone.trim()) e.phone = "Phone number is required.";
    
    if (!resumeUpload.uploadedUrl) e.resume = "Please upload your resume (PDF or DOC).";
    if (resumeUpload.uploading) e.resume = "Please wait for the resume upload to finish.";
    
    if (photoUpload.uploading) e.photo = "Please wait for the photo upload to finish.";
    
    return e;
  };

  // ── Submit ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      const firstErrorEl = document.querySelector("[data-field-error]");
      firstErrorEl?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const jobRes = await getJobBySlug(jobSlug);
      if (!jobRes.success || !jobRes.job) {
        throw new Error("This job posting could not be found or is no longer active.");
      }

      const job = jobRes.job;

      const answers = [
        { question: "Current Employment Status", answer: employmentStatus },
        { question: "Open to transitioning into full-time role?", answer: openToFullTime },
        { question: "Why do you want to join WebWorks Studio?", answer: whyJoin },
        { question: "Rate your professional communication skills (1–5)", answer: commSkill },
        { question: "Access to personal laptop/PC and stable internet?", answer: hasLaptop },
        { question: "Prior experience in sales, marketing, or customer-facing roles?", answer: priorExperience },
        { question: "How do you plan to find or reach out to potential clients?", answer: clientPlan },
      ].filter((a) => a.answer.trim() !== "");

      const result = await submitApplication({
        jobId: job._id,
        name: `${firstName.trim()} ${lastName.trim()}`,
        email: email.trim(),
        phone: phone.trim(),
        photoUrl: photoUpload.uploadedUrl || undefined,
        resumeUrl: resumeUpload.uploadedUrl,
        coverLetter: [
          location ? `Current Location: ${location}` : "",
          whyJoin ? `Why WebWorks: ${whyJoin}` : "",
        ].filter(Boolean).join("\n\n"),
        answers,
        source: "Direct",
      });

      if (!result.success) {
        // Set the message and scroll to the banner — do NOT throw,
        // so the form stays filled and the user can read the status clearly.
        setSubmitError(result.error || "Failed to submit application.");
        setTimeout(() => bannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
        return;
      }

      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err: any) {
      setSubmitError(err.message || "Something went wrong. Please try again.");
      setTimeout(() => bannerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section id="apply" className="w-full bg-white text-black pb-20 lg:pb-32 flex justify-center">
        <div className="w-full max-w-[900px] p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col items-center justify-center text-center gap-8 mx-4">
          <div className="w-20 h-20 bg-[#ccff00] flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-black" />
          </div>
          <div className="space-y-4">
            <h2 className="font-test-national font-black text-4xl sm:text-5xl uppercase tracking-wide">
              Application Submitted!
            </h2>
            <p className="font-tenor-sans text-[16px] sm:text-[18px] text-zinc-600 leading-relaxed max-w-lg mx-auto">
              Thank you, <strong>{firstName}</strong>! We&apos;ve received your application and will review it carefully. You&apos;ll hear from us within 5–7 business days.
            </p>
          </div>
          <button
            onClick={() => router.push("/career")}
            className="group bg-black text-white font-test-national font-black text-base tracking-widest uppercase px-8 py-4 flex items-center gap-2 hover:bg-[#ccff00] hover:text-black transition-colors"
          >
            BACK TO CAREERS
            <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="w-full bg-white text-black pb-20 lg:pb-32 flex justify-center scroll-mt-24">
      <div className="w-full max-w-[900px] bg-white p-8 sm:p-12 md:p-16 lg:p-20 flex flex-col mx-4 sm:mx-6 md:mx-12">

        <h2 className="font-test-national font-black text-4xl sm:text-5xl lg:text-[56px] uppercase tracking-wide mb-10 sm:mb-14">
          CANDIDATE PROFILE
        </h2>
        {/* ── Smart Status Banner — auto-scrolled into view after submit ── */}
        <div ref={bannerRef}>
          <SubmitStatusBanner message={submitError} />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-10 w-full" noValidate>

          {/* ── Photo Upload ── */}
          <div className="flex flex-col gap-5">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
              Upload Profile Photo
            </label>
            <div data-field-error={errors.photo ? "true" : undefined}>
              <FileDragDropZone
                onFileSelected={photoUpload.upload}
                uploading={photoUpload.uploading}
                uploadedUrl={photoUpload.uploadedUrl}
                uploadedFile={photoUpload.file}
                error={photoUpload.error}
                isDragging={photoUpload.isDragging}
                setIsDragging={photoUpload.setIsDragging}
                onClear={photoUpload.clear}
                accept="image/*"
                label="Drag & drop your photo or click to upload"
                formatsLabel="Supported formats: All image types"
                icon={Camera}
              />
              <FieldError message={errors.photo} />
            </div>
          </div>

          {/* ── First & Last Name ── */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="flex flex-col gap-3">
              <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. Sandipan"
                className={`w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] ${errors.firstName ? "outline outline-1 outline-red-400" : ""}`}
                data-field-error={errors.firstName ? "true" : undefined}
              />
              <FieldError message={errors.firstName} />
            </div>
            <div className="flex flex-col gap-3">
              <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="e.g. Majumder"
                className={`w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] ${errors.lastName ? "outline outline-1 outline-red-400" : ""}`}
                data-field-error={errors.lastName ? "true" : undefined}
              />
              <FieldError message={errors.lastName} />
            </div>
          </div>

          {/* ── Email ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className={`w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] ${errors.email ? "outline outline-1 outline-red-400" : ""}`}
              data-field-error={errors.email ? "true" : undefined}
            />
            <FieldError message={errors.email} />
          </div>

          {/* ── Phone ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
              Phone <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 62891 54483"
              className={`w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] ${errors.phone ? "outline outline-1 outline-red-400" : ""}`}
              data-field-error={errors.phone ? "true" : undefined}
            />
            <FieldError message={errors.phone} />
          </div>

          {/* ── Current Location ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
              Current Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Kolkata, West Bengal"
              className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
            />
          </div>

          {/* ── Resume Upload (Moved here) ── */}
          <div className="flex flex-col gap-5">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
              Upload Resume / CV <span className="text-red-500">*</span>
            </label>
            <div data-field-error={errors.resume ? "true" : undefined}>
              <FileDragDropZone
                onFileSelected={resumeUpload.upload}
                uploading={resumeUpload.uploading}
                uploadedUrl={resumeUpload.uploadedUrl}
                uploadedFile={resumeUpload.file}
                error={resumeUpload.error}
                isDragging={resumeUpload.isDragging}
                setIsDragging={resumeUpload.setIsDragging}
                onClear={resumeUpload.clear}
                accept=".pdf,.doc,.docx"
                label="Drag & drop your resume or click to upload"
                formatsLabel="Supported formats: PDF, DOC, DOCX"
                icon={FileText}
              />
              <FieldError message={errors.resume} />
            </div>
          </div>

          {/* ── Employment Status ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black">
              Current Employment Status
            </label>
            <SelectWrapper>
              <select
                value={employmentStatus}
                onChange={(e) => setEmploymentStatus(e.target.value)}
                className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] appearance-none"
              >
                <option value="">Select status...</option>
                <option value="Student">Student</option>
                <option value="Employed (Full-time)">Employed (Full-time)</option>
                <option value="Employed (Part-time)">Employed (Part-time)</option>
                <option value="Freelance">Freelance</option>
                <option value="Unemployed">Unemployed</option>
              </select>
            </SelectWrapper>
          </div>

          {/* ── Open to Full-Time ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black text-left">
              Are you open to transitioning into a full-time role in the future?
            </label>
            <SelectWrapper>
              <select
                value={openToFullTime}
                onChange={(e) => setOpenToFullTime(e.target.value)}
                className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] appearance-none"
              >
                <option value="">Select...</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
                <option value="Maybe">Maybe</option>
              </select>
            </SelectWrapper>
          </div>

          {/* ── Why Join ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black text-left">
              Why do you want to join WebWorks Studio?
            </label>
            <textarea
              value={whyJoin}
              onChange={(e) => setWhyJoin(e.target.value)}
              placeholder="Tell us what excites you about this opportunity..."
              rows={4}
              className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] resize-y"
            />
          </div>

          {/* ── Communication Skills ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black text-left">
              Rate your professional communication skills
            </label>
            <SelectWrapper>
              <select
                value={commSkill}
                onChange={(e) => setCommSkill(e.target.value)}
                className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] appearance-none"
              >
                <option value="">Select rating...</option>
                <option value="1 - Beginner">1 - Beginner</option>
                <option value="2 - Improving">2 - Improving</option>
                <option value="3 - Average">3 - Average</option>
                <option value="4 - Good">4 - Good</option>
                <option value="5 - Excellent">5 - Excellent</option>
              </select>
            </SelectWrapper>
          </div>

          {/* ── Laptop / Internet ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black text-left">
              Do you have access to a personal laptop/PC and a stable internet connection?
            </label>
            <SelectWrapper>
              <select
                value={hasLaptop}
                onChange={(e) => setHasLaptop(e.target.value)}
                className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] appearance-none"
              >
                <option value="">Select...</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            </SelectWrapper>
          </div>

          {/* ── Prior Experience ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black text-left">
              Have you had any prior experience in sales, marketing, or customer-facing roles? If yes, briefly explain.
            </label>
            <textarea
              value={priorExperience}
              onChange={(e) => setPriorExperience(e.target.value)}
              placeholder="Describe your experience..."
              rows={4}
              className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] resize-y"
            />
          </div>

          {/* ── Client Plan ── */}
          <div className="flex flex-col gap-3">
            <label className="font-test-national font-black text-lg sm:text-xl uppercase tracking-widest text-black text-left">
              How do you plan to find or reach out to potential clients during your daily 2–3 hours?
            </label>
            <textarea
              value={clientPlan}
              onChange={(e) => setClientPlan(e.target.value)}
              placeholder="Describe your approach..."
              rows={4}
              className="w-full bg-white shadow-[0_4px_24px_rgba(0,0,0,0.04)] px-5 py-4 font-tenor-sans text-[15px] sm:text-[17px] focus:outline-none focus:shadow-[0_4px_24px_rgba(204,255,0,0.25)] transition-shadow hover:shadow-[0_4px_24px_rgba(0,0,0,0.06)] resize-y"
            />
          </div>

          {/* ── Submit ── */}
          <div className="mt-4">
            <button
              type="submit"
              disabled={submitting || resumeUpload.uploading || photoUpload.uploading}
              className="group bg-[#ccff00] text-black font-test-national font-black text-lg sm:text-2xl tracking-widest uppercase px-8 sm:px-10 py-4 flex items-center justify-center gap-2 hover:bg-black hover:text-[#ccff00] transition-colors shadow-sm self-start disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  SUBMITTING...
                </>
              ) : (
                <>
                  SUBMIT APPLICATION
                  <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>

            <p className="font-tenor-sans text-[13px] text-zinc-400 mt-4">
              Fields marked <span className="text-red-500">*</span> are required.
            </p>
          </div>

        </form>
      </div>
    </section>
  );
}
