import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCandidateById } from "@/actions/candidate-actions";
import CandidateStatusSelect from "@/components/admin/candidate-status-select";
import DeleteCandidateButton from "@/components/admin/delete-candidate-button";
import AdminNotesForm from "@/components/admin/admin-notes-form";
import CandidateAvatarViewer from "@/components/admin/candidate-avatar-viewer";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  FileText,
  ExternalLink,
  Link2,
  HelpCircle,
  Briefcase,
  Calendar,
  Tag,
  Globe,
  Layers,
} from "lucide-react";

export const revalidate = 0;

interface CandidateDetailPageProps {
  params: Promise<{ id: string }>;
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    Pending:     "bg-amber-50 text-amber-700 border-amber-200",
    Reviewing:   "bg-blue-50 text-blue-700 border-blue-200",
    Shortlisted: "bg-violet-50 text-violet-700 border-violet-200",
    Interviewed: "bg-indigo-50 text-indigo-700 border-indigo-200",
    Offered:     "bg-cyan-50 text-cyan-700 border-cyan-200",
    Accepted:    "bg-emerald-50 text-emerald-700 border-emerald-200",
    Rejected:    "bg-red-50 text-red-700 border-red-200",
    Withdrawn:   "bg-zinc-100 text-zinc-500 border-zinc-200",
  };
  const cls = map[status] || "bg-zinc-100 text-zinc-500 border-zinc-200";
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border ${cls}`}
    >
      {status}
    </span>
  );
}

export default async function CandidateDetailPage({
  params,
}: CandidateDetailPageProps) {
  const { id } = await params;
  const response = await getCandidateById(id);

  if (!response.success || !response.candidate) {
    notFound();
  }

  const c = response.candidate;
  const jobTitle = c.jobSnapshot?.title || c.jobId?.title || "Deleted Job";
  const appliedDate = new Date(c.submittedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Back */}
      <Link
        href="/admin/candidates"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-black hover:dark:text-white transition-colors group"
      >
        <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
        Back to Candidates
      </Link>

      {/* Header Card */}
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="flex items-center gap-5">
            {c.photoUrl ? (
              <CandidateAvatarViewer photoUrl={c.photoUrl} name={c.name} />
            ) : (
              <div className="w-20 h-20 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center border border-zinc-200 dark:border-zinc-700 shadow-sm">
                <span className="text-2xl font-black text-zinc-400">
                  {c.name.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
            <div className="space-y-2">
              {/* Job tag */}
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-lg bg-black dark:bg-white text-white dark:text-black">
                <Briefcase className="h-3 w-3" />
                {jobTitle}
              </span>

              <h1 className="text-2xl font-black text-black dark:text-white tracking-wide">
                {c.name}
              </h1>

              <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  Applied {appliedDate}
                </span>
                {c.source && (
                  <span className="flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" />
                    via {c.source}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Status + Delete */}
          <div className="flex flex-col gap-3 items-start md:items-end">
            <StatusBadge status={c.status} />
            <div className="space-y-1">
              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Update Status
              </p>
              <CandidateStatusSelect
                candidateId={c._id}
                initialStatus={c.status}
              />
            </div>
            <DeleteCandidateButton
              candidateId={c._id}
              candidateName={c.name}
            />
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-6 md:col-span-1">
          {/* Contact */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 border-l-4 border-black dark:border-white pl-4">
              Contact
            </h2>
            <div className="space-y-3 text-sm">
              <a
                href={`mailto:${c.email}`}
                className="flex items-center gap-2 text-black dark:text-white hover:underline"
              >
                <Mail className="h-4 w-4 text-zinc-400 flex-shrink-0" />
                {c.email}
              </a>
              <a
                href={`tel:${c.phone}`}
                className="flex items-center gap-2 text-black dark:text-white hover:underline"
              >
                <Phone className="h-4 w-4 text-zinc-400 flex-shrink-0" />
                {c.phone}
              </a>
              {c.location && (
                <span className="flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
                  <MapPin className="h-4 w-4 text-zinc-400 flex-shrink-0" />
                  {c.location}
                </span>
              )}
            </div>
          </div>

          {/* Professional Links */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 border-l-4 border-black dark:border-white pl-4">
              Links
            </h2>
            <div className="space-y-2">
              {c.resumeUrl && (
                <a
                  href={c.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 bg-black dark:bg-white text-white dark:text-black rounded-xl text-xs font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors w-full justify-center"
                >
                  <FileText className="h-4 w-4" />
                  Open Resume
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
              {c.portfolioUrl && (
                <a
                  href={c.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors w-full"
                >
                  <Link2 className="h-4 w-4" />
                  Portfolio
                  <ExternalLink className="h-3 w-3 ml-auto" />
                </a>
              )}
              {c.linkedinUrl && (
                <a
                  href={c.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors w-full"
                >
                  <Link2 className="h-4 w-4" />
                  LinkedIn
                  <ExternalLink className="h-3 w-3 ml-auto" />
                </a>
              )}
              {c.githubUrl && (
                <a
                  href={c.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2.5 border border-zinc-200 dark:border-zinc-800 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors w-full"
                >
                  <Link2 className="h-4 w-4" />
                  GitHub
                  <ExternalLink className="h-3 w-3 ml-auto" />
                </a>
              )}
            </div>
          </div>

          {/* Application Details — job snapshot data that is always populated */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 border-l-4 border-black dark:border-white pl-4">
              Application Details
            </h2>
            <dl className="space-y-3 text-sm">
              {/* Job Title */}
              <div className="flex items-start gap-2">
                <Briefcase className="h-4 w-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Applied For</dt>
                  <dd className="text-black dark:text-white font-semibold">
                    {c.jobSnapshot?.title || c.jobId?.title || "Deleted Job"}
                  </dd>
                </div>
              </div>

              {/* Job Type */}
              {c.jobSnapshot?.type && (
                <div className="flex items-start gap-2">
                  <Layers className="h-4 w-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Employment Type</dt>
                    <dd className="text-black dark:text-white font-semibold">{c.jobSnapshot.type}</dd>
                  </div>
                </div>
              )}

              {/* Job Location */}
              {c.jobSnapshot?.location && (
                <div className="flex items-start gap-2">
                  <Globe className="h-4 w-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Job Location</dt>
                    <dd className="text-black dark:text-white font-semibold">{c.jobSnapshot.location}</dd>
                  </div>
                </div>
              )}

              {/* Application Source */}
              {c.source && (
                <div className="flex items-start gap-2">
                  <Tag className="h-4 w-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Application Source</dt>
                    <dd className="text-black dark:text-white font-semibold">{c.source}</dd>
                  </div>
                </div>
              )}

              {/* Submitted At */}
              <div className="flex items-start gap-2">
                <Calendar className="h-4 w-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                <div>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Date Applied</dt>
                  <dd className="text-black dark:text-white font-semibold">{appliedDate}</dd>
                </div>
              </div>

              {/* Candidate location from form */}
              {c.location && (
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 text-zinc-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">Candidate Location</dt>
                    <dd className="text-black dark:text-white font-semibold">{c.location}</dd>
                  </div>
                </div>
              )}
            </dl>
          </div>
        </div>

        {/* Right column */}
        <div className="space-y-6 md:col-span-2">
          {/* Cover Letter */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 border-l-4 border-black dark:border-white pl-4">
              Cover Letter
            </h2>
            {c.coverLetter ? (
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed whitespace-pre-line">
                {c.coverLetter}
              </p>
            ) : (
              <p className="text-sm text-zinc-400 italic">
                No cover letter provided.
              </p>
            )}
          </div>

          {/* Q&A Answers */}
          {c.answers && c.answers.length > 0 && (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 border-l-4 border-black dark:border-white pl-4">
                Screening Answers
              </h2>
              <div className="space-y-5">
                {c.answers.map((item: { question: string; answer: string }, idx: number) => (
                  <div key={idx} className="space-y-1.5">
                    <div className="flex items-start gap-2">
                      <HelpCircle className="h-4 w-4 text-zinc-400 mt-0.5 flex-shrink-0" />
                      <p className="text-xs font-bold text-black dark:text-white">{item.question}</p>
                    </div>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 pl-6 leading-relaxed border-l-4 border-black dark:border-zinc-700 ml-2">
                      {item.answer || (
                        <span className="italic text-zinc-400">No answer provided</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin Notes */}
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 space-y-4">
            <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500 border-l-4 border-black dark:border-white pl-4">
              Admin Notes
            </h2>
            <AdminNotesForm
              candidateId={c._id.toString()}
              initialNotes={c.adminNotes || ""}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
