import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getJobs } from "@/actions/job-actions";

export default async function CareersPositions() {
    const response = await getJobs({ activeOnly: true });
    const openPositions = response.success ? response.jobs || [] : [];

    return (
        <section className="w-full bg-[#fafafa] text-black py-20 lg:py-32 flex flex-col items-center">
            <div className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col items-center">

                {/* HEADER */}
                <div className="flex flex-col items-center text-center w-full mb-16 lg:mb-24">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]"></span>
                        <span className="text-black font-jetbrains-mono tracking-[0.2em] text-[11px] sm:text-[20px] font-bold uppercase">
                            OUR OPEN POSITIONS
                        </span>
                    </div>
                    <h2 className="font-test-national font-black text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[1] uppercase tracking-wide scale-y-[1.1] flex flex-col items-center">
                        <span>VIEW JOB DESCRIPTION &</span>
                        <span className="flex items-center gap-4 mt-2 sm:mt-4">
                            FILL UP
                            <span className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 pt-2 pb-0 sm:pt-3 sm:pb-1 -rotate-[3deg] shadow-lg">
                                THE FORM
                            </span>
                        </span>
                    </h2>
                </div>

                {/* JOB LISTINGS */}
                {openPositions.length === 0 ? (
                    <div className="text-center py-20">
                        <p className="font-tenor-sans text-zinc-400 text-lg">No open positions right now. Check back soon!</p>
                    </div>
                ) : (
                    <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 lg:gap-16">
                        {openPositions.map((job: any) => (
                            <div
                                key={job._id}
                                className="bg-white shadow-[0_8px_40px_rgba(0,0,0,0.1)] p-8 sm:p-12 lg:p-16 flex flex-col items-start transition-transform duration-500 hover:-translate-y-1"
                            >
                                {/* Job Title */}
                                <div className="bg-[#ccff00] px-4 sm:px-6 py-2 sm:py-3 mb-8 shadow-sm border border-black/5 self-start">
                                    <h3 className="font-test-national font-black text-2xl sm:text-3xl md:text-5xl uppercase tracking-wide scale-y-[1.1] mt-1 text-black leading-none">
                                        {job.title}
                                    </h3>
                                </div>

                                {/* Description */}
                                <div
                                    className="font-tenor-sans text-[14px] sm:text-[17px] leading-[1.5] text-zinc-700 text-justify mb-10 sm:mb-12 prose prose-zinc max-w-none"
                                    dangerouslySetInnerHTML={{ __html: job.overview }}
                                />

                                {/* Bullets */}
                                <div className="flex flex-col gap-4 mb-10 sm:mb-12">
                                    {job.type && (
                                        <div className="flex items-start gap-4">
                                            <CheckCircleIcon />
                                            <span className="font-sans text-[16px] sm:text-[18px] text-zinc-800 leading-snug">
                                                <strong>Type:</strong> {job.type}
                                            </span>
                                        </div>
                                    )}
                                    {job.location && (
                                        <div className="flex items-start gap-4">
                                            <CheckCircleIcon />
                                            <span className="font-sans text-[16px] sm:text-[18px] text-zinc-800 leading-snug">
                                                <strong>Location:</strong> {job.location}
                                            </span>
                                        </div>
                                    )}
                                    {job.experienceLevel && (
                                        <div className="flex items-start gap-4">
                                            <CheckCircleIcon />
                                            <span className="font-sans text-[16px] sm:text-[18px] text-zinc-800 leading-snug">
                                                <strong>Experience:</strong> {job.experienceLevel} Level
                                            </span>
                                        </div>
                                    )}
                                    {job.deadline && (
                                        <div className="flex items-start gap-4">
                                            <CheckCircleIcon />
                                            <span className="font-sans text-[16px] sm:text-[18px] text-zinc-800 leading-snug">
                                                <strong>Deadline:</strong> {new Date(job.deadline).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
                                            </span>
                                        </div>
                                    )}
                                    {job.salary?.disclosed && job.salary?.min && (
                                        <div className="flex items-start gap-4">
                                            <CheckCircleIcon />
                                            <span className="font-sans text-[16px] sm:text-[18px] text-zinc-800 leading-snug">
                                                <strong>Salary:</strong> {job.salary.currency} {job.salary.min.toLocaleString()}
                                                {job.salary.max ? ` – ${job.salary.max.toLocaleString()}` : "+"} / {job.salary.period}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                {/* CTA */}
                                <Link
                                    href={`/career/${job.slug}`}
                                    className="group bg-[#ccff00] text-black font-test-national font-black text-lg sm:text-2xl tracking-wide uppercase px-6 sm:px-8 pt-3 pb-2 flex items-center gap-2 hover:bg-black hover:text-[#ccff00] transition-colors shadow-sm self-start"
                                >
                                    VIEW JOB DESCRIPTION <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                </Link>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

function CheckCircleIcon() {
    return (
        <svg className="w-[22px] h-[22px] shrink-0 text-black mt-0.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1.999 14.413-3.713-3.705L7.7 11.292l2.299 2.295 5.294-5.294 1.414 1.414-6.706 6.706z" />
        </svg>
    );
}