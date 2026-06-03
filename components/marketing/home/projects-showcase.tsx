import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ProjectsSection() {
    return (
        <section className="w-full bg-white text-black py-20 lg:py-32 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">

                {/* ========================================================
                    HEADER SECTION
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-20">

                    {/* Header Left */}
                    <div className="lg:col-span-7 flex flex-col items-start">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="h-[2px] w-12 bg-[#ccff00]"></span>
                            <span className="text-black tracking-[0.2em] text-[20px] font-bold font-jetbrains-mono uppercase">
                                [1] WHO WE ACTUALLY ARE
                            </span>
                        </div>

                        <h2 className="font-test-national font-black text-[3.5rem] sm:text-[4.5rem] lg:text-[5.5rem] leading-[0.9] uppercase tracking-wide scale-y-[1.1] origin-top-left">
                            HAVE A LOOK AT<br />
                            OUR AWESOME
                            <span className="inline-block bg-[#ccff00] text-black px-4 lg:px-5 pt-3 pb-1 ml-4 -rotate-[4deg] scale-y-[0.9] shadow-sm">
                                PROJECTS
                            </span>
                        </h2>
                    </div>

                    {/* Header Right */}
                    <div className="lg:col-span-5 flex flex-col justify-end">
                        <p className="font-tenor-sans text-[15px] sm:text-[20px] leading-[1.6] text-zinc-600 text-justify">
                            We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture. From strategic restructuring to flawless frontend code, we fix the systems that hold you back so you can scale without friction. <span className="text-zinc-400">We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture.</span>
                        </p>
                    </div>
                </div>

                {/* ========================================================
                    STAGGERED GRID SECTION
                ======================================================== */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 lg:gap-16">

                    {/* LEFT COLUMN */}
                    <div className="flex flex-col gap-16 lg:gap-24">

                        {/* Project 1 */}
                        <div className="flex flex-col group cursor-pointer font-test-national">
                            <div
                                className="w-full aspect-[3/3] bg-zinc-100 mb-6 overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
                                style={{ clipPath: "polygon(0 0, calc(100% - 80px) 0, 100% 80px, 100% 100%, 80px 100%, 0 calc(100% - 80px))" }}
                            >
                                {/* Replace with your actual project image */}
                                <img src="home-IMG/projects/project-1.png" alt="Personal Portfolio" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-zinc-400 font-bold uppercase tracking-wider text-2xl mb-2">
                                APRIL 2026
                            </p>
                            <h3 className="font-test-national font-black text-2xl sm:text-4xl leading-[1.1] tracking-wide uppercase mb-4 ">
                                Personal Portfolio For Highlighting Skills To The Recruiters
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <Tag text="UX AUDIT" />
                                <Tag text="PERSONAL PORTFOLIO" />
                                <Tag text="DESIGN + DEVELOPMENT" />
                            </div>
                        </div>

                        {/* Project 2 */}
                        <div className="flex flex-col group cursor-pointer font-test-national ">
                            <div
                                className="w-full aspect-[3/3] bg-zinc-100 mb-6 overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
                                style={{ clipPath: "polygon(0 0, calc(100% - 80px) 0, 100% 80px, 100% 100%, 80px 100%, 0 calc(100% - 80px))" }}
                            >
                                <img src="home-IMG/projects/project-3.png" alt="SK Enterprise" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-zinc-400 font-bold uppercase tracking-wider text-2xl mb-2">
                                MAY 2026
                            </p>
                            <h3 className="font-test-national font-black text-2xl sm:text-4xl leading-[1.1] tracking-wide uppercase mb-4 ">
                                SK ENTERPRISE : A Modular Furniture Manufacturer Company
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <Tag text="UX AUDIT" />
                                <Tag text="MODULAR KITCHEN" />
                                <Tag text="DESIGN + DEVELOPMENT" />
                                <Tag text="BRANDING" />
                                <Tag text="CONSULTING" />
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN (Staggered Downward) */}
                    <div className="flex flex-col gap-16 lg:gap-24 md:mt-0  ">

                        {/* Right Column Intro Text & View All Link */}
                        <div className="flex flex-col mb-4 md:-mb-8 lg:-mb-12">
                            <p className="font-tenor-sans text-[18px] leading-[1.6] text-zinc-600 text-justify mb-8">
                                We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture. From strategic restructuring to flawless frontend code, we fix the systems that hold you back so you can scale without friction. We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture.
                            </p>
                            <Link href="/portfolio" className="group flex items-center gap-2 border-b border-black pb-1 hover:text-zinc-500 transition-colors self-start">
                                <span className="text-xs font-bold tracking-wide uppercase">View All</span>
                                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Link>
                        </div>

                        {/* Project 3 */}
                        <div className="flex flex-col group cursor-pointer font-test-national">
                            <div
                                className="w-full aspect-[3/3] bg-zinc-100 mb-6 overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
                                // Top-Left and Bottom-Right cut
                                style={{ clipPath: "polygon(0 0, calc(100% - 80px) 0, 100% 80px, 100% 100%, 80px 100%, 0 calc(100% - 80px))" }}
                            >
                                <img src="home-IMG/projects/project-2.png" alt="TF Cakes" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-zinc-400 font-bold uppercase tracking-wider text-2xl mb-2">
                                SEP 2025
                            </p>
                            <h3 className=" font-black text-2xl sm:text-4xl leading-[1.1] tracking-wide uppercase mb-4 ">
                                Managing TF CAKES : Cake Brand With 20 + shops all over India
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <Tag text="UX AUDIT" />
                                <Tag text="E-COMMERCE" />
                                <Tag text="DESIGN + DEVELOPMENT" />
                                <Tag text="MAINTENANCE" />
                                <Tag text="REACT.JS" />
                            </div>
                        </div>

                        {/* Project 4 */}
                        <div className="flex flex-col group cursor-pointer font-test-national">
                            <div
                                className="w-full aspect-[3/3] bg-zinc-100 mb-6 overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]"
                                // Top-Right and Bottom-Left cut
                                style={{ clipPath: "polygon(0 0, calc(100% - 80px) 0, 100% 80px, 100% 100%, 80px 100%, 0 calc(100% - 80px))" }}
                            >
                                <img src="home-IMG/projects/project-4.png" alt="Rajyotok Entertainment" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-zinc-400 font-bold uppercase tracking-wider text-2xl mb-2">
                                DEC 2025
                            </p>
                            <h3 className=" font-black text-2xl sm:text-4xl leading-[1.1] tracking-wide uppercase mb-4 ">
                                RAJYOTOK ENTERTAINMENT : An Event Management Platform
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                <Tag text="UX AUDIT" />
                                <Tag text="E-COMMERCE" />
                                <Tag text="DESIGN + DEVELOPMENT" />
                                <Tag text="MAINTENANCE" />
                                <Tag text="REACT.JS" />
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

// ============================================================
// HELPER COMPONENT FOR TAGS
// ============================================================
function Tag({ text }: { text: string }) {
    return (
        <span className="bg-[#e3ff66] text-black text-[18.5px] font-bold font-test-national tracking-widest uppercase px-3 py-1.5 rounded-full">
            {text}
        </span>
    );
}