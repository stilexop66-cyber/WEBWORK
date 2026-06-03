import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, MapPin, Clock, Briefcase, Calendar, DollarSign, Zap } from "lucide-react";
import { getJobBySlug } from "@/actions/job-actions";

export default async function JobDetails({ slug }: { slug: string }) {
    const response = await getJobBySlug(slug);

    if (!response.success || !response.job) {
        notFound();
    }

    const job = response.job;

    return (
        <section className="w-full bg-[#fafafa] text-black py-20 lg:py-32">
            <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row gap-12 lg:gap-20">

                {/* ── LEFT COLUMN: Main Content ──────────────────────────── */}
                <div className="flex-1 min-w-0">

                    {/* Back Link */}
                    <Link
                        href="/career"
                        className="inline-flex items-center gap-2 font-jetbrains-mono text-[11px] tracking-widest uppercase text-zinc-500 hover:text-black transition-colors mb-12"
                    >
                        <span className="text-lg leading-none">←</span> Back to Careers
                    </Link>

                    {/* Job Title */}
                    <div className="mb-10">
                        <span className="inline-block bg-[#ccff00] text-black font-test-national font-black text-xs sm:text-sm tracking-widest uppercase px-4 py-1.5 mb-6">
                            {job.department || job.type}
                        </span>
                        <h1 className="font-test-national font-black text-[2.8rem] sm:text-[4rem] md:text-[5rem] uppercase tracking-wide scale-y-[1.1] origin-left text-black leading-[1]">
                            {job.title}
                        </h1>
                    </div>

                    {/* Quick Meta Row */}
                    <div className="flex flex-wrap gap-4 mb-14 pb-14 border-b-2 border-black">
                        <MetaBadge icon={<Briefcase className="w-4 h-4" />} text={job.type} />
                        <MetaBadge icon={<MapPin className="w-4 h-4" />} text={job.location} />
                        {job.experienceLevel && (
                            <MetaBadge icon={<Zap className="w-4 h-4" />} text={`${job.experienceLevel} Level`} />
                        )}
                        {job.deadline && (
                            <MetaBadge
                                icon={<Calendar className="w-4 h-4" />}
                                text={`Deadline: ${new Date(job.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}`}
                            />
                        )}
                        {job.salary?.disclosed && job.salary?.min && (
                            <MetaBadge
                                icon={<DollarSign className="w-4 h-4" />}
                                text={`${job.salary.currency} ${job.salary.min.toLocaleString()}${job.salary.max ? `–${job.salary.max.toLocaleString()}` : "+"} / ${job.salary.period}`}
                            />
                        )}
                    </div>

                    {/* About the Role */}
                    <div className="mb-14">
                        <SectionHeading number="01" title="About The Role" />
                        <div
                            className="font-tenor-sans text-[15px] sm:text-[18px] leading-[1.8] text-zinc-700 text-justify prose prose-zinc max-w-none"
                            dangerouslySetInnerHTML={{ __html: job.overview }}
                        />
                        {job.description && (
                            <div
                                className="font-tenor-sans text-[15px] sm:text-[18px] leading-[1.8] text-zinc-700 mt-6 prose prose-zinc max-w-none"
                                dangerouslySetInnerHTML={{ __html: job.description }}
                            />
                        )}
                    </div>

                    {/* Requirements */}
                    {job.requirements?.length > 0 && (
                        <div className="mb-14">
                            <SectionHeading number="02" title="Requirements" />
                            <ul className="flex flex-col gap-4">
                                {job.requirements.map((req: string, i: number) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <span className="mt-[9px] w-[6px] h-[6px] bg-black shrink-0" />
                                        <span className="font-tenor-sans text-[15px] sm:text-[17px] text-zinc-700 leading-[1.7]">{req}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Responsibilities */}
                    {job.responsibilities?.length > 0 && (
                        <div className="mb-14">
                            <SectionHeading number="03" title="Responsibilities" />
                            <ul className="flex flex-col gap-4">
                                {job.responsibilities.map((resp: string, i: number) => (
                                    <li key={i} className="flex items-start gap-4">
                                        <span className="mt-[9px] w-[6px] h-[6px] bg-[#ccff00] border border-black/20 shrink-0" />
                                        <span className="font-tenor-sans text-[15px] sm:text-[17px] text-zinc-700 leading-[1.7]">{resp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Benefits */}
                    {job.benefits?.length > 0 && (
                        <div className="mb-14">
                            <SectionHeading number="04" title="What We Offer" />
                            <ul className="flex flex-col gap-4">
                                {job.benefits.map((benefit: string, i: number) => (
                                    <li key={i} className="flex items-start gap-4 bg-white p-4 border border-zinc-100 shadow-sm">
                                        <CheckIcon />
                                        <span className="font-tenor-sans text-[15px] sm:text-[17px] text-zinc-700 leading-[1.7]">{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {/* Skills */}
                    {job.skills?.length > 0 && (
                        <div className="mb-16">
                            <SectionHeading number="05" title="Skills" />
                            <div className="flex flex-wrap gap-3">
                                {job.skills.map((skill: string, i: number) => (
                                    <span
                                        key={i}
                                        className="bg-black text-white font-test-national font-black text-xs tracking-widest uppercase px-5 py-2.5"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Apply CTA */}
                    <div className="flex flex-col sm:flex-row items-start gap-4 pt-10 border-t-2 border-black">
                        <Link
                            href={`/career/${slug}/apply`}
                            className="group bg-[#ccff00] text-black font-test-national font-black text-lg sm:text-2xl tracking-wide uppercase px-8 sm:px-10 pt-3 pb-2 flex items-center gap-3 hover:bg-black hover:text-[#ccff00] transition-colors shadow-sm"
                        >
                            APPLY NOW
                            <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                        <p className="font-tenor-sans text-sm text-zinc-500 self-center">
                            Takes less than 5 minutes
                        </p>
                    </div>
                </div>

                {/* ── RIGHT COLUMN: Sticky Summary Card ─────────────────── */}
                <div className="w-full lg:w-[340px] shrink-0">
                    <div className="sticky top-28 bg-white border-2 border-black shadow-[4px_4px_0px_black] p-8 flex flex-col gap-6">

                        <h3 className="font-test-national font-black text-2xl uppercase tracking-wide">
                            Job Summary
                        </h3>
                        <div className="w-8 h-[3px] bg-[#ccff00]" />

                        <div className="flex flex-col gap-5">
                            <SummaryRow label="Position" value={job.title} />
                            <SummaryRow label="Type" value={job.type} />
                            {job.department && <SummaryRow label="Department" value={job.department} />}
                            {job.experienceLevel && <SummaryRow label="Experience" value={`${job.experienceLevel} Level`} />}
                            <SummaryRow label="Location" value={job.location} />
                            {job.startDate && <SummaryRow label="Start Date" value={job.startDate} />}
                            {job.deadline && (
                                <SummaryRow
                                    label="Deadline"
                                    value={new Date(job.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                                />
                            )}
                            {job.salary?.disclosed && job.salary?.min && (
                                <SummaryRow
                                    label="Salary"
                                    value={`${job.salary.currency} ${job.salary.min.toLocaleString()}${job.salary.max ? `–${job.salary.max.toLocaleString()}` : "+"} / ${job.salary.period}`}
                                />
                            )}
                        </div>

                        <Link
                            href={`/career/${slug}/apply`}
                            className="w-full bg-black text-white font-test-national font-black text-base tracking-widest uppercase px-6 py-4 flex items-center justify-center gap-2 hover:bg-[#ccff00] hover:text-black transition-colors mt-2"
                        >
                            APPLY FOR THIS JOB <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                        </Link>
                    </div>
                </div>

            </div>
        </section>
    );
}

/* ── Helper Components ─────────────────────────────────────────── */

function SectionHeading({ number, title }: { number: string; title: string }) {
    return (
        <div className="flex items-center gap-4 mb-8">
            <span className="font-jetbrains-mono text-[11px] font-bold tracking-widest text-zinc-400 uppercase shrink-0">
                {number}
            </span>
            <h2 className="font-test-national font-black text-3xl sm:text-4xl md:text-5xl uppercase tracking-wide scale-y-[1.1] origin-left">
                {title}
            </h2>
        </div>
    );
}

function MetaBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
    return (
        <div className="inline-flex items-center gap-2 bg-white border border-zinc-200 px-4 py-2 shadow-sm">
            <span className="text-zinc-500">{icon}</span>
            <span className="font-tenor-sans text-[13px] font-bold text-zinc-700 uppercase tracking-wide">{text}</span>
        </div>
    );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex flex-col gap-0.5 pb-4 border-b border-zinc-100 last:border-0 last:pb-0">
            <span className="font-jetbrains-mono text-[10px] uppercase tracking-widest text-zinc-400">{label}</span>
            <span className="font-tenor-sans text-[14px] font-bold text-black">{value}</span>
        </div>
    );
}

function CheckIcon() {
    return (
        <svg className="w-5 h-5 shrink-0 text-black mt-0.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1.999 14.413-3.713-3.705L7.7 11.292l2.299 2.295 5.294-5.294 1.414 1.414-6.706 6.706z" />
        </svg>
    );
}