import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { getProjectBySlug, getProjects } from "@/actions/project-actions";

export default async function ProjectDetails({ slug }: { slug: string }) {
    const response = await getProjectBySlug(slug);

    if (!response.success || !response.project) {
        notFound();
    }

    const project = response.project;

    // Fetch adjacent published projects for prev/next nav
    const allRes = await getProjects({ publishedOnly: true });
    const allProjects = allRes.success ? allRes.projects || [] : [];
    const currentIndex = allProjects.findIndex((p: any) => p.slug === slug);
    const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
    const nextProject = currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

    return (
        <section className="w-full bg-white text-black">

            {/* ── 1. PROJECT TITLE SECTION ───────────────────────────── */}
            <div className="w-full bg-white py-16 md:pt-16 border-b-0 border-none">
                <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">

                    {/* Back Link */}
                    <Link
                        href="/portfolio"
                        className="inline-flex items-center gap-2 font-jetbrains-mono text-[11px] tracking-widest uppercase text-zinc-500 hover:text-black transition-colors mb-12"
                    >
                        <span className="text-lg leading-none">←</span> Back to Portfolio
                    </Link>

                    {/* Service Type Tag */}
                    <div className="mb-6">
                        <span className="inline-block bg-[#ccff00] text-black font-test-national font-black text-xs sm:text-sm tracking-widest uppercase px-4 py-1.5">
                            {project.serviceType}
                        </span>
                    </div>

                    {/* Big Title */}
                    <h1 className="font-test-national font-black text-[2.8rem] sm:text-[4rem] md:text-[5.5rem] lg:text-[7rem] leading-[1] uppercase tracking-wide scale-y-[1.1] origin-top-left mb-8">
                        {project.title}
                    </h1>

                    {/* Tagline */}
                    {project.tagline && (
                        <p className="font-tenor-sans text-[16px] sm:text-[20px] text-zinc-500 leading-[1.6] max-w-[700px]">
                            {project.tagline}
                        </p>
                    )}

                    {/* Meta Tags Row */}
                    <div className="flex flex-wrap gap-3 mt-8">
                        {project.timeline && (
                            <span className="bg-zinc-100 text-black font-test-national font-black text-xs tracking-widest uppercase px-4 py-2">
                                ⏱ {project.timeline}
                            </span>
                        )}
                        {project.client && (
                            <span className="bg-zinc-100 text-black font-test-national font-black text-xs tracking-widest uppercase px-4 py-2">
                                👤 {project.client}
                            </span>
                        )}
                        {project.industry && (
                            <span className="bg-zinc-100 text-black font-test-national font-black text-xs tracking-widest uppercase px-4 py-2">
                                🏭 {project.industry}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* ── 2. COVER IMAGE (Full Width) ────────────────────────── */}
            {/*<div className="w-full bg-zinc-950 aspect-[16/7] overflow-hidden">*/}
            {/*    <img*/}
            {/*        src={project.images?.cover || "/placeholder-cover.jpg"}*/}
            {/*        alt={project.title}*/}
            {/*        className="w-full h-full object-cover opacity-90"*/}
            {/*    />*/}
            {/*</div>*/}

            {/* ── 3. MAIN CONTENT + SIDEBAR ──────────────────────────── */}
            <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 py-20 lg:pb-10 lg:pt-0 flex flex-col lg:flex-row gap-16 lg:gap-24">

                {/* Left: Main Narrative */}
                <div className="flex-1 min-w-0 flex flex-col gap-16">

                    {/* Overview / Description */}
                    {project.description && (
                        <div>
                            <SectionHeading number="01" title="Project Overview" />
                            <div
                                className="font-tenor-sans text-[15px] sm:text-[18px] text-zinc-700 leading-[1.9] prose prose-zinc max-w-none"
                                dangerouslySetInnerHTML={{ __html: project.description }}
                            />
                        </div>
                    )}

                    {/* Challenge */}
                    {project.challenge && (
                        <div>
                            <SectionHeading number="02" title="The Challenge" />
                            <div
                                className="font-tenor-sans text-[15px] sm:text-[18px] text-zinc-700 leading-[1.9] prose prose-zinc max-w-none"
                                dangerouslySetInnerHTML={{ __html: project.challenge }}
                            />
                        </div>
                    )}

                    {/* Solution */}
                    {project.solution && (
                        <div>
                            <SectionHeading number="03" title="Our Solution" />
                            <div
                                className="font-tenor-sans text-[15px] sm:text-[18px] text-zinc-700 leading-[1.9] prose prose-zinc max-w-none"
                                dangerouslySetInnerHTML={{ __html: project.solution }}
                            />
                        </div>
                    )}

                    {/* Results */}
                    {project.results && (
                        <div>
                            <SectionHeading number="04" title="Results &amp; Impact" />
                            <div
                                className="font-tenor-sans text-[15px] sm:text-[18px] text-zinc-700 leading-[1.9] prose prose-zinc max-w-none"
                                dangerouslySetInnerHTML={{ __html: project.results }}
                            />
                        </div>
                    )}
                </div>

                {/* Right: Sticky Project Info Card */}
                <div className="w-full lg:w-[300px] shrink-0">
                    <div className="sticky top-28 bg-white border-2 border-black shadow-[4px_4px_0px_black] p-8 flex flex-col gap-6">

                        <h3 className="font-test-national font-black text-2xl uppercase tracking-wide">
                            Project Info
                        </h3>
                        <div className="w-8 h-[3px] bg-[#ccff00]" />

                        <div className="flex flex-col gap-5">
                            <InfoRow label="Client" value={project.client || "Confidential"} />
                            <InfoRow label="Service" value={project.serviceType} />
                            {project.industry && <InfoRow label="Industry" value={project.industry} />}
                            {project.timeline && <InfoRow label="Timeline" value={project.timeline} />}
                        </div>

                        {/* Tech Stack */}
                        {project.techStack?.length > 0 && (
                            <div className="pt-4 border-t border-zinc-100">
                                <span className="font-jetbrains-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-3">
                                    Tech Stack
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {project.techStack.map((tech: string) => (
                                        <span key={tech} className="bg-black text-white font-test-national font-black text-[9px] tracking-widest uppercase px-2.5 py-1.5">
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Tags */}
                        {project.tags?.length > 0 && (
                            <div className="pt-4 border-t border-zinc-100">
                                <span className="font-jetbrains-mono text-[10px] uppercase tracking-widest text-zinc-400 block mb-3">
                                    Tags
                                </span>
                                <div className="flex flex-wrap gap-2">
                                    {project.tags.map((tag: string) => (
                                        <span key={tag} className="bg-zinc-100 text-zinc-700 font-tenor-sans text-[11px] font-bold uppercase tracking-wide px-2.5 py-1.5">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Live URL */}
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-black text-white font-test-national font-black text-sm tracking-widest uppercase px-6 py-4 flex items-center justify-center gap-2 hover:bg-[#ccff00] hover:text-black transition-colors mt-2"
                            >
                                VIEW LIVE SITE <ExternalLink className="w-4 h-4" />
                            </a>
                        )}
                    </div>
                </div>
            </div>

            {/* ── 4. GALLERY (Full Width) ────────────────────────────── */}
            {(project.images?.gallery?.length > 0 || project.images?.thumbnail) && (
                <div className="w-full bg-zinc-50 py-20 border-t-2 border-black">
                    <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12">
                        <h2 className="font-test-national font-black text-4xl sm:text-6xl lg:text-7xl uppercase tracking-wide scale-y-[1.1] origin-left mb-12">
                            FINAL PRODUCT
                        </h2>

                        {/* Thumbnail Large Preview */}
                        {project.images?.thumbnail && project.images.thumbnail !== project.images.cover && (
                            <div className="w-full aspect-[16/9] bg-zinc-200 overflow-hidden mb-4 shadow-md">
                                <img
                                    src={project.images.thumbnail}
                                    alt={`${project.title} thumbnail`}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        )}

                        {/* Gallery Grid */}
                        {project.images?.gallery?.length > 0 && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                                {project.images.gallery.map((src: string, i: number) => (
                                    <div key={i} className="w-full aspect-[4/3] bg-zinc-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                        <img
                                            src={src}
                                            alt={`${project.title} — ${i + 1}`}
                                            className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                                        />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* ── 5. PREVIOUS / NEXT NAVIGATION ─────────────────────── */}
            <div className="w-full border-t-2 border-black">
                <div className="w-full max-w-[1200px] mx-auto px-6 md:px-12 py-12 flex items-center justify-between gap-6">

                    {prevProject ? (
                        <Link
                            href={`/portfolio/${prevProject.slug}`}
                            className="group flex flex-col gap-1 hover:opacity-70 transition-opacity"
                        >
                            <span className="font-jetbrains-mono text-[10px] text-zinc-400 uppercase tracking-widest">← Previous</span>
                            <span className="font-test-national font-black text-lg sm:text-2xl uppercase truncate max-w-[280px]">
                                {prevProject.title}
                            </span>
                        </Link>
                    ) : <div />}

                    {nextProject && (
                        <Link
                            href={`/portfolio/${nextProject.slug}`}
                            className="group flex flex-col gap-1 items-end hover:opacity-70 transition-opacity"
                        >
                            <span className="font-jetbrains-mono text-[10px] text-zinc-400 uppercase tracking-widest">Next →</span>
                            <span className="font-test-national font-black text-lg sm:text-2xl uppercase truncate max-w-[280px] text-right">
                                {nextProject.title}
                            </span>
                        </Link>
                    )}
                </div>
            </div>

        </section>
    );
}

/* ── Helper Components ─────────────────────────────────────────── */

function SectionHeading({ number, title }: { number: string; title: string }) {
    return (
        <div className="flex items-baseline gap-4 mb-8 pb-4 border-b-2 border-black">
            <span className="font-jetbrains-mono text-[11px] font-bold tracking-widest text-zinc-400 uppercase shrink-0">
                {number}
            </span>
            <h2 className="font-test-national font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide scale-y-[1.1] origin-left">
                {title}
            </h2>
        </div>
    );
}

function InfoRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col gap-0.5 pb-4 border-b border-zinc-100 last:border-0 last:pb-0">
            <span className="font-jetbrains-mono text-[10px] uppercase tracking-widest text-zinc-400">{label}</span>
            <span className="font-tenor-sans text-[14px] font-bold text-black">{value}</span>
        </div>
    );
}