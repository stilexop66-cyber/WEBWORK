import { ArrowUpRight } from "lucide-react";
import { getProjectBySlug } from "@/actions/project-actions";

export default async function ProjectHero({ slug }: { slug: string }) {
    const response = await getProjectBySlug(slug);
    const project = response.success ? response.project : null;

    return (
        <section className="relative w-full min-h-screen pt-20 pb-20 flex flex-col items-center justify-center overflow-hidden bg-white">

            {/* Background Layer */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none">
                <div className="absolute inset-0 bg-contain bg-no-repeat bg-center opacity-100 blur-none"
                    style={{ backgroundImage: project?.images?.cover ? `url(${project.images.cover})` : "none", backgroundColor: "#050505" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/50"></div>
            </div>



            {/* Main Content */}
            <div className="relative z-10 w-full h-full max-w-[1300px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col items-start mt-120 md:mt-120">

                {/* Monitor Mockup */}
                {/*<div className="w-full relative bg-[#050505] rounded-lg sm:rounded-2xl border-[8px] sm:border-[16px] border-[#0a0a0a] shadow-[0_30px_60px_rgba(0,0,0,0.6)] overflow-hidden flex flex-col justify-end aspect-square sm:aspect-[4/3] md:aspect-[16/9]">*/}
                {/*    <div className="absolute inset-0 z-0 opacity-40 mix-blend-luminosity">*/}
                {/*        <img*/}
                {/*            src={project?.images?.cover || "/hero-images/portfolio-hero.png"}*/}
                {/*            alt={project?.title || "Project"}*/}
                {/*            className="w-full h-full object-cover object-top"*/}
                {/*        />*/}
                {/*        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent"></div>*/}
                {/*    </div>*/}


                {/*</div>*/}

                {/* Project Info Overlay */}
                <div className="relative z-10 w-full px-5 sm:px-5 lg:px-3 pb-8 sm:pb-12 lg:pb-5">
                    {project ? (
                        <div className="space-y-3">
                            <div className="flex flex-wrap gap-2 mb-4">
                                {project.serviceType && (
                                    <span className="bg-[#ccff00] text-black font-test-national font-black text-[18px] sm:text-xl tracking-widest uppercase px-3 py-1">
                                            {project.serviceType}
                                        </span>
                                )}
                                {project.timeline && (
                                    <span className="bg-white/10 text-white font-jetbrains-mono text-[18px] sm:text-xl tracking-widest uppercase px-3 py-1">
                                            {project.timeline}
                                        </span>
                                )}
                            </div>
                            <p className="font-test-national italic text-white text-[1rem] sm:text-[2rem] lg:text-[2.5rem] leading-[1.4] text-justify tracking-normal drop-shadow-2xl line-clamp-4">
                                {project.tagline || project.description?.replace(/<[^>]+>/g, "").slice(0, 300)}
                            </p>
                        </div>
                    ) : (
                        <p className="font-test-national italic text-white text-[0.70rem] sm:text-[1rem] lg:text-[1.65rem] leading-[1.4] drop-shadow-2xl">
                            Loading project details...
                        </p>
                    )}
                </div>

                {/* Live URL Button */}
                {project?.liveUrl && (
                    <div className="mt-0 z-20 ml-2 sm:ml-4">
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-[#ccff00] text-black font-test-national font-black text-xl sm:text-3xl tracking-widest uppercase px-8 sm:px-8 py-3 sm:py-3 flex items-center gap-2 hover:bg-white hover:text-black transition-colors shadow-lg"
                        >
                            VIEW WEBSITE <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </a>
                    </div>
                )}
            </div>
        </section>
    );
}