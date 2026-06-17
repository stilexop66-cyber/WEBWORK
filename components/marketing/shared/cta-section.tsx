"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function CtaSection() {
    return (
        <section className="w-full bg-white text-black overflow-hidden flex flex-col pt-10 sm:pt-16 pb-10 md:pb-16">

            {/* ========================================================
                PART 1: "LET'S SIT & TALK" (Top Split Section)
            ======================================================== */}
            <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-8  mb-10 lg:mb-28">

                {/* Left Side: Headline */}
                <div className="xl:col-span-6 flex flex-col items-start">
                    <div className="flex items-center gap-4 mb-6">
                        <span className="h-[2px] w-12 bg-[#ccff00]"></span>
                        <span className="text-black tracking-[0.2em] text-[20px] font-bold uppercase font-jetbrains-mono">
                            [4] WANT TO CONNECT WITH US ?
                        </span>
                    </div>

                    <h2 className="font-test-national font-black text-[3.5rem] sm:text-[5.5rem] lg:text-[7.25rem] leading-[0.85] uppercase tracking-wide scale-y-[1.1] origin-top-left">
                        LET’S SIT &<br />
                        TALK
                        <span className="inline-block bg-[#ccff00] text-black px-4 lg:px-6 pt-3 pb-1 ml-4 -rotate-[4deg] scale-y-[0.9]">
                            SOMETHING
                        </span>
                    </h2>
                </div>

                {/* Right Side: Paragraph & Links */}
                <div className="xl:col-span-6 flex flex-col justify-end xl:pl-12">
                    <p className="font-tenor-sans text-[15px] sm:text-[20px] leading-[1.6] mb-10 text-justify">
                        <span className="text-black font-medium">We are the tactical intervention for scaling digital products. When messy interfaces and sluggish code slow your growth, we step in to diagnose, restructure, and optimize. </span>
                        <span className="text-zinc-400">From deep-tier system overhauls to pixel-perfect, lightning-fast frontend deployment, we build the flawless machinery your business deserves.</span>
                    </p>

                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full gap-8 sm:gap-0">
                        {/* View All Link */}
                        <Link href="/contact" className="group flex items-center gap-2 border-b border-black pb-1 hover:text-zinc-500 transition-colors">
                            <span className="text-lg font-bold tracking-wide font-tenor-sans ">View All</span>
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>

                        {/* Social Icons & Line */}
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <div className="flex items-center gap-3">
                                <SocialIcon icon={<LinkedInIcon />} />
                                <SocialIcon icon={<YouTubeIcon />} />
                                <SocialIcon icon={<InstagramIcon />} />
                                <SocialIcon icon={<TelegramIcon />} />
                            </div>
                            <div className="h-[2px] w-16 sm:w-24 bg-black ml-4"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ========================================================
                PART 2: FADED HEADER
            ======================================================== */}
            <div className="w-full text-center mb-8 px-4">
                <h2 className="font-test-national font-black text-[4.1rem] sm:text-[5rem] lg:text-[9rem] leading-[0.8] uppercase tracking-wide scale-y-[1.2] bg-linear-to-b from-[#000000]  to-transparent bg-clip-text text-transparent">
                    HAVE A PROJECT ? LET’S TALK
                </h2>
            </div>

            {/* ========================================================
                PART 3: BLACK SCROLLING MARQUEE
            ======================================================== */}
            <div className="w-full bg-black py-4 sm:py-6 overflow-hidden flex flex-nowrap mb-12 lg:mb-20 relative">
                <div className="flex flex-nowrap items-center gap-4 sm:gap-8 animate-marquee shrink-0 pr-4 sm:pr-8">
                    <MarqueeContent />
                </div>
                <div className="flex flex-nowrap items-center gap-4 sm:gap-8 animate-marquee shrink-0 pr-4 sm:pr-8" aria-hidden="true">
                    <MarqueeContent />
                </div>
                <div className="flex flex-nowrap items-center gap-4 sm:gap-8 animate-marquee shrink-0 pr-4 sm:pr-8" aria-hidden="true">
                    <MarqueeContent />
                </div>

            </div>

            {/* ========================================================
                PART 4: MASSIVE FLOATING COMPOSITION (Let's Build Something)
            ======================================================== */}
            <div className="relative w-full max-w-350 mx-auto flex flex-col items-center justify-center px-4 lg:pb-10 pt-0">

                <div className="w-full flex flex-col items-center leading-[0.8] text-center">

                    {/* Row 1: LET'S BUILD + 3 Cards */}
                    <div className="w-full flex justify-between items-start xl:px-[5%] relative z-0">
                        <h3 className="font-test-national font-black text-[6rem] md:text-[8rem] lg:text-[9.5rem] uppercase scale-y-[1.2] bg-gradient-to-b from-[#000000] to-transparent bg-clip-text text-transparent z-10 text-left relative tracking-wide lg:text-nowrap md:pt-5">
                            LET’S BUILD
                        </h3>
                        {/* Top Right - 3 Cards */}
                        <div className="hidden lg:flex gap-6 z-10 pr-[2%] pt-0">
                            <div className="bg-black w-[240px] h-[160px] flex-shrink-0 rotate-[4deg] hover:rotate-0 transition-transform p-0">
                                <img src="home-IMG/cta/placeholder-project-1.png" alt="Project" className="w-full h-full object-cover bg-white" />
                            </div>
                            <div className="bg-black w-[240px] h-[160px] flex-shrink-0 rotate-[-6deg] hover:rotate-0 transition-transform p-0 mt-4">
                                <img src="home-IMG/cta/placeholder-project-2.png" alt="Project" className="w-full h-full object-cover bg-white" />
                            </div>
                            <div className="bg-black w-[240px] h-[160px] flex-shrink-0 rotate-[8deg] hover:rotate-0 transition-transform p-0 -mt-2">
                                <img src="home-IMG/cta/placeholder-project-3.png" alt="Project" className="w-full h-full object-cover bg-white" />
                            </div>
                        </div>
                    </div>

                    {/* Row 2 */}
                    <div className="w-full relative flex justify-center items-center mt-6 md:mt-8 lg:mt-6 z-0">
                        <h3 className="font-test-national font-black text-[6.5rem] sm:text-[7rem] md:text-[12rem] lg:text-[15rem] uppercase scale-y-[1.2] bg-gradient-to-b from-[#000000] to-transparent bg-clip-text text-transparent z-10 text-center tracking-wide ">
                            SOMETHING
                        </h3>

                        {/* Mid Left Card */}
                        <div className="absolute left-[2%] xl:left-[0%] top-[55%] -translate-y-1/2 z-0 hidden lg:block">
                            <div className="bg-black w-[250px] h-[200px] p-0 rotate-[-10deg] hover:rotate-0 transition-transform">
                                <img src="home-IMG/cta/placeholder-project-4.png" alt="Project" className="w-full h-full object-cover bg-white" />
                            </div>
                        </div>

                        {/* Mid Right Card */}
                        <div className="absolute right-[2%] xl:right-[0%] top-[40%] -translate-y-1/2 z-0 hidden lg:block">
                            <div className="bg-black w-[250px] h-[200px] p-0 rotate-[5deg] hover:rotate-0 transition-transform">
                                <img src="home-IMG/cta/placeholder-project-5.png" alt="Project" className="w-full h-full object-cover bg-white" />
                            </div>
                        </div>

                        {/* Pill: BUSINESS ENHANCEMENT */}
                        <div className="absolute top-[-15%] lg:top-[-16%] left-[7%] lg:left-[18%] z-30 rotate-[-12deg] hidden sm:block">
                            <div className="bg-[#ccff00] text-black font-test-national font-bold text-xs lg:text-[20px] tracking-widest uppercase px-3 lg:px-6  py-2 rounded-full">
                                BUSINESS ENHANCEMENT
                            </div>
                        </div>

                        {/* Rectangle: CONTACT US */}
                        <div className="absolute bottom-[-10%] lg:bottom-[-5%] right-[27%] lg:right-[25%] z-30 group hidden sm:block">
                            <Link href="/contact" className="bg-[#ccff00] text-black font-test-national  text-xl lg:text-[28px] tracking-wide uppercase px-4 lg:px-8 pt-4 pb-2 lg:pt-5 lg:pb-3 flex items-center gap-2 hover:bg-black hover:text-[#ccff00] transition-colors relative z-40">
                                CONTACT US <ArrowUpRight className="w-6 h-6 lg:w-8 lg:h-8 stroke-[1.3]" />
                            </Link>
                        </div>
                    </div>

                    {/* Row 3 */}
                    <div className="w-full relative flex justify-center mt-1 md:mt-3 lg:mt-2 z-0">
                        <h3 className="font-test-national font-black text-[3rem] sm:text-[3.5rem] md:text-[6.2rem] lg:text-[9.5rem] uppercase scale-y-[1.2] bg-gradient-to-b from-[#000000] to-transparent bg-clip-text text-transparent z-10 text-center tracking-wide pt-3 md:pt-5 lg:pt-8 relative text-nowrap">
                            THAT IMPROVES BUSINESS
                        </h3>

                        {/* Pill: BRAND VALUE */}
                        <div className="absolute top-[-5%] lg:top-[3%] right-[8%] lg:right-[5%] z-30 rotate-[12deg] hidden sm:block">
                            <div className="bg-[#ccff00] text-black font-test-national  text-xs lg:text-[20px] tracking-widest uppercase px-6 py-2 rounded-full">
                                BRAND VALUE
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}

// ============================================================
// HELPER COMPONENTS
// ============================================================

function MarqueeContent() {
    const items = ["SOFTWARE", "PRODUCT", "WEBSITE", "MARKETING", "SALES", "BUSINESS STRATEGY"];
    return (
        <div className="flex items-center gap-4 sm:gap-8">
            {items.map((item, index) => (
                <div key={index} className="flex items-center gap-4 sm:gap-8">
                    <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-white"></span>
                    <span className="font-sans font-black text-2xl sm:text-4xl text-white tracking-tighter uppercase scale-y-[1.1]">
                        {item}
                    </span>
                </div>
            ))}
        </div>
    );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
    return (
        <Link
            href="#"
            className="w-8 h-8 rounded-full bg-[#ccff00] text-black flex items-center justify-center hover:bg-black hover:text-[#ccff00] transition-colors"
        >
            {icon}
        </Link>
    );
}

// Precise SVGs matching the exact icons
function LinkedInIcon() {
    return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>;
}

function YouTubeIcon() {
    return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M21.582 6.186c-.23-.86-.908-1.538-1.768-1.768-1.56-.418-7.814-.418-7.814-.418s-6.254 0-7.814.418c-.86.23-1.538.908-1.768 1.768-.418 1.56-.418 5.814-.418 5.814s0 4.254.418 5.814c.23.86.908 1.538 1.768 1.768 1.56.418 7.814.418 7.814.418s6.254 0 7.814-.418c.86-.23 1.538-.908 1.768-1.768.418-1.56.418-5.814.418-5.814s0-4.254-.418-5.814zm-11.582 8.814v-6l5.714 3-5.714 3z"/></svg>;
}

function InstagramIcon() {
    return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
}

function TelegramIcon() {
    return <svg className="w-4 h-4 pl-[2px] pt-[2px]" viewBox="0 0 24 24" fill="currentColor"><path d="M18.384 22.779c.322.228.731.285 1.107.12.374-.165.615-.523.636-.926l1.875-18.375c.032-.341-.125-.675-.417-.887-.291-.21-.676-.238-.992-.075l-20 10.375c-.347.18-.57.532-.591.921-.022.389.167.763.504 1.002l5.772 4.095 3.324-9.972-7.564 6.702 3.639 2.58 1.542-4.995 5.568 5.43c.277.27.674.379 1.042.274l4.555 3.729zm-7.616-9.141l-1.923 6.223-1.636-5.26 9.39-8.318-5.831 7.355z"/></svg>;
}