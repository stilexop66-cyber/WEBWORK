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
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050505]"/>
            </div>

            {/* 2. Floating Social Icons (Right Side) */}
            <div className="absolute right-12 top-1/2 -translate-y-3/2 z-50 flex-col gap-4 hidden md:flex">
                <Link href="#" className="w-10 h-10 rounded border border-[#ccff00]/30 flex items-center justify-center text-[#ccff00] hover:bg-[#ccff00] hover:text-black transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                </Link>
                <Link href="#" className="w-10 h-10 rounded border border-[#ccff00]/30 flex items-center justify-center text-[#ccff00] hover:bg-[#ccff00] hover:text-black transition-all">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>
                </Link>
                <Link href="#" className="w-10 h-10 rounded border border-[#ccff00]/30 flex items-center justify-center text-[#ccff00] hover:bg-[#ccff00] hover:text-black transition-all">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </Link>
            </div>

            {/* 3. Main Content Container */}
            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10  lg:px-10 flex flex-col justify-center">

                {/* Tagline */}
                <div className="flex items-center gap-4 mb-4 sm:mb-6">
                    <span className="h-[2px] w-8 sm:w-12 bg-[#ccff00]"></span>
                    <span className="text-zinc-300 tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm font-semibold uppercase font-jetbrains-mono">
                        [0] WE HELP YOUR BRAND STAND OUT
                    </span>
                </div>

                {/* Massive Headline Box (Scaled for mobile) */}
                <div className="relative w-full mb-8 sm:mb-10">
                    <h1 className="font-test-national font-black uppercase leading-[0.85] tracking-wide text-white text-[5rem] min-[400px]:text-[5.7rem] sm:text-[6.5rem] md:text-[9.5rem] lg:text-[9.5rem]">
                        WE <span className="text-[#ccff00]">DEVELOP</span> &<br/>
                        CRAFT YOUR <span className="text-[#ccff00]">BUSINESS.</span>
                    </h1>

                    <div className="absolute top-[10%] md:top-[-50%] lg:top-[-19%] right-[15%] lg:right-[40%] w-[80px] sm:w-[120px] lg:w-[120px] hidden lg:block">
                        <img src="/hero-images/homeHero.svg" alt="Digital Architecture" className="w-full h-auto object-contain"/>
                    </div>
                </div>

                {/* Bottom Split Section */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">

                    {/* Left Side: Stats and Button */}
                    <div className="lg:col-span-8 flex flex-col gap-8 sm:gap-10">

                        {/* Stats Row */}
                        <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-4 sm:gap-x-6 sm:gap-y-4 text-xs sm:text-[13px] font-bold tracking-[0.1em] text-white uppercase">

                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">
                                    <Star className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4 fill-[#ccff00]"/>
                                </div>
                                <span>4.7 <span className="text-zinc-400 font-medium ml-1">GOOGLE REVIEWS</span></span>
                            </div>

                            <div className="w-1 h-1 rounded-full bg-zinc-600 hidden sm:block"/>

                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">
                                    <Users className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4 fill-[#ccff00]"/>
                                </div>
                                <span>20+ <span className="text-zinc-400 font-medium ml-1">CLIENT REVIEWS</span></span>
                            </div>

                            <div className="w-full h-0 hidden sm:block lg:hidden"/>

                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">
                                    <AppWindow className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4"/>
                                </div>
                                <span>30+ <span className="text-zinc-400 font-medium ml-1">DEPLOYED WEBSITES</span></span>
                            </div>

                            <div className="w-1 h-1 rounded-full bg-zinc-600 hidden sm:block lg:block"/>

                            <div className="flex items-center gap-2">
                                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-[#ccff00]/10 flex items-center justify-center border border-[#ccff00]/20">
                                    <Globe className="text-[#ccff00] w-3 h-3 sm:w-4 sm:h-4"/>
                                </div>
                                <span>25+ <span className="text-zinc-400 font-medium ml-1">SOCIAL MEDIA HANDLES</span></span>
                            </div>

                        </div>

                        <div>
                            <Link href="/portfolio" className="inline-flex bg-[#ccff00] text-black font-test-national font-black uppercase tracking-wide text-sm sm:text-3xl px-3 py-3 sm:px-8 sm:py-3 items-center gap-2 sm:gap-3 hover:bg-white transition-colors duration-300">
                                OUR WORKS <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5 stroke-[3]"/>
                            </Link>
                        </div>

                    </div>

                    {/* Right Side: Paragraph and About Link */}
                    <div className="lg:col-span-4 relative flex flex-col justify-end">
                        <div className="border-l border-zinc-700 pl-4 sm:pl-6 mb-6">
                            <p className="text-zinc-200 leading-relaxed text-xs sm:text-[15px] font-tenor-sans text-justify">
                                We step into your business ecosystem, diagnose the friction points, and engineer
                                seamless digital architecture. From strategic restructuring to flawless frontend code,
                                we fix the systems that hold you back so you can scale without friction.
                            </p>
                        </div>

                        <div className="pl-4 sm:pl-6 relative inline-block self-start">
                            <Link href="/about" className="text-zinc-300 flex items-center gap-2 hover:text-[#ccff00] transition-colors text-xs sm:text-sm tracking-widest uppercase mb-1">
                                About Us <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 text-[#ccff00]"/>
                            </Link>
                            <div className="w-[80%] h-[1px] bg-[#ccff00]"></div>
                            <div className="text-[6px] sm:text-[8px] text-zinc-600 mt-1 tracking-widest absolute -bottom-4 left-4 sm:left-6 whitespace-nowrap">
                                1 0 0 1 0 1 1 1 0 0 1 0 1 1 0 0 0 1 0 0 1
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* 4. Bottom Text Tickers (Responsive Wrapper) */}
            <div className="absolute bottom-4 sm:bottom-8 left-0 w-full px-4 sm:px-6 md:px-12 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-1 sm:gap-0 z-10">
                <span className="text-[8px] sm:text-[10px] md:text-[15px] tracking-[0.15em] sm:tracking-[0.25em] text-zinc-200 uppercase text-center sm:text-left">
                    WE BUILD WEBSITES THAT SPEAK.
                </span>
                <span className="text-[8px] sm:text-[10px] md:text-[15px] tracking-[0.15em] sm:tracking-[0.25em] text-zinc-200 uppercase text-center sm:text-right">
                    WE BUILD BRANDS THAT ADDS VALUE.
                </span>
            </div>

        </section>
    );
}