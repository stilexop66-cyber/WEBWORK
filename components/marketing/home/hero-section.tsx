import Link from "next/link";
import { ArrowUpRight, Star, Users, AppWindow, Globe } from "lucide-react";


export default function HeroSection() {
    return (
        <section
            className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden bg-none pt-32 lg:pt-10 pb-24 lg:pb-16">


            {/* 1. Background Asset Layer */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none">

                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen"
                >
                    <source src="/videos/Hero%20BG.mp4" type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050505]" />

            </div>



            {/* 3. Main Content Container */}{/* Main Content Container */}
<div className="relative z-10 w-full max-w-[1400px] mx-auto pr-4 sm:pr-6 md:pr-10 lg:pr-10 pt-16 lg:pt-16 flex flex-col justify-center">


                {/* Tagline */}
                <div className="flex items-center gap-4 mb-4 sm:mb-6">

                    <span className="h-[2px] w-8 sm:w-12 bg-[#ccff00]"></span>

                    <span className="text-zinc-300 tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm font-semibold uppercase font-jetbrains-mono">
                        [0] WE HELP YOUR BRAND STAND OUT
                    </span>

                </div>



                {/* Headline */}
                <div className="relative w-full mb-8 sm:mb-10">

                    <h1 className="font-test-national font-black uppercase leading-[0.85] tracking-wide text-white text-[5rem] min-[400px]:text-[5.7rem] sm:text-[6.5rem] md:text-[9.5rem] lg:text-[9.5rem]">

                        WE <span className="text-[#ccff00]">DEVELOP</span> &<br/>

                        CRAFT YOUR <span className="text-[#ccff00]">BUSINESS.</span>

                    </h1>


                </div>
                
                    {/* Node Logo - Right of BUSINESS */}
    <div className="absolute bottom-[57%] right-[18%] lg:right-[20%] w-[60px] sm:w-[60px] lg:w-[60px]">

        <img
            src="/home-IMG/logos/la_node.svg"
            alt="Node Logo"
            className="w-full h-auto object-contain opacity-80 pointer-events-none select-none"
        />

    </div>




                {/* Bottom Split Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">


                    {/* Left */}
                    <div className="lg:col-span-8 flex flex-col gap-8 sm:gap-10">


                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-x-6 sm:gap-y-4 text-xs sm:text-[13px] font-bold tracking-[0.1em] text-white uppercase">


                            <div className="flex items-center gap-2">

                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">

                                    <Star className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4 fill-[#ccff00]" />

                                </div>

                                <span>
                                    4.7 <span className="text-zinc-400 font-medium ml-1">
                                        GOOGLE REVIEWS
                                    </span>
                                </span>

                            </div>



                            <div className="flex items-center gap-2">

                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">

                                    <Users className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4 fill-[#ccff00]" />

                                </div>

                                <span>
                                    20+ <span className="text-zinc-400 font-medium ml-1">
                                        CLIENT REVIEWS
                                    </span>
                                </span>

                            </div>




                            <div className="flex items-center gap-2">

                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">

                                    <AppWindow className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4" />

                                </div>

                                <span>
                                    30+ <span className="text-zinc-400 font-medium ml-1">
                                        DEPLOYED WEBSITES
                                    </span>
                                </span>

                            </div>



                            <div className="flex items-center gap-2">

                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">

                                    <Globe className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4" />

                                </div>

                                <span>
                                    25+ <span className="text-zinc-400 font-medium ml-1">
                                        SOCIAL MEDIA HANDLES
                                    </span>
                                </span>

                            </div>


                        </div>




                        <div>

                            <Link
                                href="/portfolio"
                                className="inline-flex bg-[#ccff00] text-black font-test-national font-black uppercase tracking-wide text-sm sm:text-3xl px-3 py-3 sm:px-8 sm:py-3 items-center gap-2 sm:gap-3 hover:bg-white transition-colors duration-300"
                            >

                                OUR WORKS

                                <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]" />

                            </Link>

                        </div>


                    </div>




                    {/* Right */}
                    <div className="lg:col-span-4 relative flex flex-col justify-end">


                        <div className="border-l border-zinc-700 pl-4 sm:pl-6 mb-6">

                            <p className="text-zinc-200 leading-relaxed text-xs sm:text-[15px] font-tenor-sans text-justify">

                                We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture. From strategic restructuring to flawless frontend code, we fix the systems that hold you back so you can scale without friction.

                            </p>


                        </div>



                        <Link
                            href="/about"
                            className="text-zinc-300 flex items-center gap-2 hover:text-[#ccff00] transition-colors text-xs sm:text-sm tracking-widest uppercase"
                        >

                            About Us

                            <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 text-[#ccff00]" />

                        </Link>
                        {/* Amazon Logo */}
<div className="mt-8 w-[40px] sm:w-[40px] lg:w-[40px] opacity-80 pointer-events-none select-none">

    <img
        src="/home-IMG/logos/foundation_social-amazon.svg"
        alt="Amazon Logo"
        className="w-full h-auto object-contain"
    />

</div>


                    </div>


                </div>


            </div>
            {/* database logo -*/}

<div className="absolute bottom-[80%] left-1/2 -translate-x-[-50%] z-10 w-[40px] sm:w-[40px] lg:w-[40px] opacity-100 pointer-events-none select-none">

                <img
                    src="/home-IMG/logos/material-symbols-light_database.svg"
                    alt="React Logo"
                    className="w-full h-auto object-contain"
                />

            </div>



            {/* React Logo -*/}
            <div className="absolute bottom-[14%] left-1/2 -translate-x-[250%] z-10 w-[40px] sm:w-[40px] lg:w-[40px] opacity-80 pointer-events-none select-none">

                <img
                    src="/home-IMG/logos/tabler_brand-react.svg"
                    alt="React Logo"
                    className="w-full h-auto object-contain"
                />

            </div>





            {/* Bottom Text */}
            <div className="absolute bottom-4 sm:bottom-8 left-0 w-full px-4 sm:px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-1 sm:gap-0 z-10">


                <span className="text-[8px] sm:text-[10px] md:text-[15px] tracking-[0.15em] sm:tracking-[0.25em] text-zinc-200 uppercase">

                    WE BUILD WEBSITES THAT SPEAK.

                </span>


                <span className="text-[8px] sm:text-[10px] md:text-[15px] tracking-[0.15em] sm:tracking-[0.25em] text-zinc-200 uppercase">

                    WE BUILD BRANDS THAT ADDS VALUE.

                </span>


            </div>


        </section>
    );
}