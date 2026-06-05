import React from "react";
import Link from "next/link";
import { getProjects } from "../../../actions/project-actions";
import { getJobs } from "../../../actions/job-actions";
import { getCandidates } from "../../../actions/candidate-actions";
import {
  FolderKanban,
  Briefcase,
  Users,
  ArrowRight,
  Plus,
  Sparkles,
  Inbox,
} from "lucide-react";

export const revalidate = 0; // Disable dynamic caching for administrative routes

export default async function AdminDashboardPage() {
  const [projectsRes, jobsRes, candidatesRes] = await Promise.all([
    getProjects(),
    getJobs(),
    getCandidates(),
  ]);

  const projectsCount = projectsRes.success ? projectsRes.projects?.length || 0 : 0;
  const jobsCount = jobsRes.success ? jobsRes.jobs?.length || 0 : 0;
  const candidates = candidatesRes.success ? candidatesRes.candidates || [] : [];
  
  const pendingCount = candidates.filter((c: any) => c.status === "Pending").length;
  const recentCandidates = candidates.slice(0, 5);

  const stats = [
    {
      name: "Portfolio Case Studies",
      value: projectsCount,
      icon: FolderKanban,
      color: "text-violet-500 bg-violet-500/10 border-violet-500/20",
    },
    {
      name: "Open Career Postings",
      value: jobsCount,
      icon: Briefcase,
      color: "text-indigo-500 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      name: "Pending Applicants",
      value: pendingCount,
      icon: Users,
      color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tight flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-violet-500 animate-pulse" />
            Dashboard Overview
          </h1>
          <p className="text-xs text-zinc-500 mt-0.5">
            Real-time analytics and management controls for WebWorks Studio.
          </p>
        </div>

        {/* Quick action triggers */}
        <div className="flex gap-2">
          <Link
            href="/admin/projects/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-violet-600 hover:bg-violet-750 text-white rounded-xl text-xs font-bold transition-all duration-350 cursor-pointer shadow-md"
          >
            <Plus className="h-4 w-4" />
            New Case Study (Project)
          </Link>
          <Link
            href="/admin/jobs/new"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-zinc-800 border border-zinc-750 hover:bg-zinc-700 text-zinc-200 rounded-xl text-xs font-bold transition-all duration-300 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            New Job Post
          </Link>
        </div>
      </div>

      {/* Numerical Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          return (
            <div
              key={idx}
              className="p-6 bg-zinc-900/40 border border-zinc-850 rounded-3xl flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest block">
                  {stat.name}
                </span>
                <span className="text-3xl font-black text-white block">
                  {stat.value}
                </span>
              </div>
              <div className={`p-3.5 rounded-2xl border ${stat.color}`}>
                <Icon className="h-6 w-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Recents candidate checklist */}
      <div className="bg-zinc-900/20 border border-zinc-850 rounded-3xl p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-zinc-850 pb-4">
          <div className="space-y-1">
            <h2 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <Users className="h-4.5 w-4.5 text-violet-500" />
              Recent Applications
            </h2>
            <p className="text-[10px] text-zinc-500">
              The latest candidate application submissions for your open positions.
            </p>
          </div>
          <Link
            href="/admin/candidates"
            className="inline-flex items-center text-xs font-bold text-violet-400 hover:text-violet-300 transition-colors group"
          >
            All Candidates
            <ArrowRight className="h-4.5 w-4.5 ml-1 transition-transform duration-300 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {recentCandidates.length === 0 ? (
          <div className="text-center py-12">
            <Inbox className="h-8 w-8 text-zinc-650 mx-auto mb-2 opacity-50" />
            <p className="text-zinc-500 text-xs font-semibold">No recent applications found.</p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-850 overflow-hidden rounded-2xl border border-zinc-850">
            {recentCandidates.map((cand: any) => (
              <div
                key={cand._id}
                className="flex items-center justify-between p-4 hover:bg-zinc-850/20 transition-all text-xs"
              >
                <div className="space-y-1">
                  <p className="font-bold text-white">{cand.name}</p>
                  <p className="text-[10px] text-zinc-500">
                    Applying for: <span className="font-semibold text-zinc-400">{cand.jobId?.title || "Unknown Position"}</span>
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  <span className="hidden sm:inline text-[10px] text-zinc-500">
                    {new Date(cand.submittedAt).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                  
                  <span
                    className={`inline-flex font-bold tracking-wider uppercase text-[8px] px-2 py-0.8 rounded-lg border ${
                      cand.status === "Pending"
                        ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                        : cand.status === "Reviewing"
                        ? "bg-blue-500/10 text-blue-500 border-blue-500/20"
                        : cand.status === "Interviewed"
                        ? "bg-violet-500/10 text-violet-500 border-violet-500/20"
                        : cand.status === "Accepted"
                        ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20"
                        : "bg-rose-500/10 text-rose-500 border-rose-500/20"
                    }`}
                  >
                    {cand.status}
                  </span>

                  <Link
                    href={`/admin/candidates/${cand._id}`}
                    className="p-1 rounded-lg border border-zinc-800 hover:bg-zinc-800 text-zinc-450 hover:text-white transition-colors"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
