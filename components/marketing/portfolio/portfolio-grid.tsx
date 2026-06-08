import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProjects } from "@/actions/project-actions";

export default async function PortfolioGrid() {
    const response = await getProjects({ publishedOnly: true });
    const projects = response.success ? response.projects || [] : [];

    return (
        <section className="w-full bg-white text-black py-20 lg:py-32 flex flex-col items-center">

            {/* HEADER */}
            <div className="flex flex-col items-center text-center mb-16 lg:mb-24 w-full px-6">
                <div className="flex items-center gap-4 mb-8">
                    <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]"></span>
                    <span className="text-zinc-500 font-jetbrains-mono tracking-[0.2em] text-[11px] sm:text-[20px] font-bold uppercase">
                        [{projects.length}] OUR PROJECTS
                    </span>
                </div>
                <h2 className="font-test-national font-black text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[1] uppercase tracking-wide scale-y-[1.1] flex flex-col items-center">
                    <span>TAKE A DEEP LOOK AT OUR</span>
                    <span className="flex items-center gap-3 sm:gap-5 mt-2 sm:mt-4">
                        AMAZING
                        <span className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 pt-2 pb-0 sm:pt-3 sm:pb-1 -rotate-[3deg] shadow-lg">
                            PROJECTS
                        </span>
                    </span>
                </h2>
            </div>

            {/* GRID */}
            {projects.length === 0 ? (
                <div className="text-center py-20">
                    <p className="font-tenor-sans text-zinc-400 text-lg">No projects published yet. Check back soon.</p>
                </div>
            ) : (
                <div className="w-full max-w-[1300px] mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-14">
                    {projects.map((project: any) => (
                        <div
                            key={project._id}
                            className="bg-white p-4 sm:p-6 lg:p-8 shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-zinc-100 flex flex-col group"
                        >
                            {/* Project Image */}
                            <div className="w-full aspect-[4/3] bg-zinc-100 mb-6 sm:mb-8 overflow-hidden relative">
                                <img
                                    src={project.images?.cover || "/hero-images/portfolio-hero.png"}
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                />
                            </div>

                            {/* Meta */}
                            <p className="text-zinc-400 font-test-national font-black uppercase tracking-widest text-[11px] sm:text-xl mb-3">
                                {project.serviceType}
                            </p>

                            <h3 className="font-test-national font-black text-[1.6rem] sm:text-[2rem] lg:text-[2.2rem] leading-[1.1] tracking-wide uppercase mb-4">
                                {project.title}
                            </h3>

                            {project.tagline && (
                                <p className="font-tenor-sans text-[14px] sm:text-[16px] text-zinc-500 leading-relaxed mb-8">
                                    {project.tagline}
                                </p>
                            )}

                            <Link
                                href={`/portfolio/${project.slug}`}
                                className="bg-[#ccff00] text-black font-test-national font-black text-sm sm:text-xl tracking-widest uppercase px-6 sm:px-8 py-3 flex items-center gap-2 hover:bg-black hover:text-[#ccff00] transition-colors shadow-sm self-start mt-auto"
                            >
                                VIEW PROJECT <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5]" />
                            </Link>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}