"use client";

import {useState} from "react";

export default function AboutMissionFounder() {
    const [activeTab, setActiveTab] = useState<"goal" | "mission" | "vision">("mission");

    return (
        <section className="w-full bg-white text-black py-20 lg:py-32 overflow-hidden">
            <div className="max-w-[1300px] mx-auto px-6 md:px-12">

                {/* ========================================================
                    PART 1: MISSION & GOALS (Tabbed Section)
                ======================================================== */}
                <div className="flex flex-col items-center mb-24 lg:mb-32">

                    {/* Eyebrow */}
                    <div className="flex items-center gap-4 mb-6">
                        <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]"></span>
                        <span className="text-black tracking-[0.2em] text-[11px] sm:text-[20px] font-jetbrains-mono font-bold uppercase">
                            [2] OUR MISSION
                        </span>
                    </div>

                    {/* Headline */}
                    <h2 className="font-test-national font-black text-[2.5rem] sm:text-[3.5rem] lg:text-[6rem] leading-[1.1] uppercase tracking-wide scale-y-[1.1] text-center mb-10">
                        OUR GOALS THAT DOES OUR<br/>
                        COMPANY
                        <span
                            className="inline-block bg-[#ccff00] text-black px-4 lg:px-6 pt-2 pb-0 lg:pt-3 lg:pb-1 ml-4 -rotate-[3deg] scale-y-[0.9] shadow-sm">
                            FOLLOW
                        </span>
                    </h2>

                    {/* Tabs */}
                    <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-16">
                        <TabButton
                            text="OUR GOAL"
                            isActive={activeTab === "goal"}
                            onClick={() => setActiveTab("goal")}
                        />
                        <TabButton
                            text="OUR MISSION"
                            isActive={activeTab === "mission"}
                            onClick={() => setActiveTab("mission")}
                        />
                        <TabButton
                            text="OUR VISION"
                            isActive={activeTab === "vision"}
                            onClick={() => setActiveTab("vision")}
                        />
                    </div>

                    {/* Tab Content Area */}
                    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">

                        {/* Left: Office Image with Floating Badge */}
                        <div
                            className="relative w-full min-h-[300px] lg:min-h-[400px] bg-zinc-200 overflow-hidden shadow-lg">
                            <img
                                src="about-IMG/ourMissonFounder/about-office.png"
                                alt="Webworks Studio Office"
                                className="absolute inset-0 w-full h-full object-cover"
                            />

                            {/* Glassmorphism Client Badge */}
                            <div
                                className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 bg-white/20 backdrop-blur-md border border-white/30 rounded-full px-3 py-2 sm:px-4 sm:py-3 flex items-center gap-3 sm:gap-4 shadow-xl">
                                {/* Overlapping Avatars */}
                                <div className="flex items-center -space-x-3">
                                    <div
                                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-zinc-300 border-2 border-white overflow-hidden">
                                        <img src="/avatar-1.jpg" alt="" className="w-full h-full object-cover"/></div>
                                    <div
                                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-zinc-400 border-2 border-white overflow-hidden">
                                        <img src="/avatar-2.jpg" alt="" className="w-full h-full object-cover"/></div>
                                    <div
                                        className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-zinc-500 border-2 border-white overflow-hidden">
                                        <img src="/avatar-3.jpg" alt="" className="w-full h-full object-cover"/></div>
                                </div>
                                <div className="flex flex-col">
                                    <span
                                        className="font-sans font-black text-white text-xs sm:text-sm leading-none tracking-wide">15+</span>
                                    <span className="font-serif text-white/90 text-[10px] sm:text-xs tracking-wide">Trusted Clients</span>
                                </div>
                            </div>
                        </div>

                        {/* Right: Dynamic Text Content */}
                        <div
                            className="flex flex-col justify-center bg-white border border-zinc-100 shadow-[0_8px_30px_rgba(0,0,0,0.04)] p-8 sm:p-12 lg:p-8">
                            <h3 className="font-test-national font-black text-3xl sm:text-6xl uppercase tracking-wide scale-y-[1.1] origin-left mb-8 flex items-center">
                                <span className="bg-[#ccff00] px-3 pt-2 pb-1">
                                    {activeTab === "goal" ? "OUR GOAL" : activeTab === "mission" ? "OUR MISSION" : "OUR VISION"}
                                </span>
                            </h3>

                            {/* Simple crossfade wrapper for content */}
                            <div
                                className="font-tenor-sans text-[14.5px] sm:text-[16px] leading-[1.8] text-zinc-700 text-justify animate-in fade-in duration-500">
                                {activeTab === "mission" && (
                                    <p>
                                        Our mission at Webworks Studio is to engineer absolute clarity out of technical
                                        complexity and operational chaos. We blend the sharp precision of business
                                        architecture with high-end, meticulous design craft to build digital products
                                        that don&#39;t just function flawlessly, but actively accelerate growth. Beyond the
                                        systems we build, we are committed to architecting an ecosystem that empowers
                                        the next generation of digital builders—equipping them with the high-caliber
                                        engineering frameworks and tactical business logic needed to become entirely
                                        self-dependent.
                                    </p>
                                )}
                                {activeTab === "goal" && (
                                    <p>
                                        Our goal is to systematically eliminate digital friction for scaling businesses.
                                        We aim to bridge the gap between aesthetic appeal and raw backend performance,
                                        delivering solutions that provide measurable ROI. By focusing on logic-first
                                        engineering and user-centric design, we strive to become the strategic technical
                                        partner for brands looking to dominate their respective markets.
                                    </p>
                                )}
                                {activeTab === "vision" && (
                                    <p>
                                        Our vision is to redefine the standard of digital agency partnerships. We
                                        envision a future where technology acts as a seamless extension of human intent,
                                        unburdened by clunky interfaces or fragile codebases. Webworks Studio seeks to
                                        be at the forefront of this shift, cultivating a global footprint of robust,
                                        scalable platforms and a community of elite, independent developers.
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ========================================================
                    PART 2: OUR FOUNDER (Split Editorial Section)
                ======================================================== */}
                <div className="pt-10 border-0 border-zinc-100">

                    {/* Header Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 mb-16 lg:mb-20">
                        <div className="lg:col-span-6 flex flex-col items-start">
                            <div className="flex items-center gap-4 mb-6">
                                <span className="h-[2px] w-12 bg-[#ccff00]"></span>
                                <span className="text-black tracking-[0.2em] text-[20px] font-jetbrains-mono font-bold uppercase">
                                    OUR FOUNDER
                                </span>
                            </div>
                            <h2 className="font-test-national font-black text-[3rem] sm:text-[4rem] lg:text-[5.40rem] leading-[0.9] uppercase tracking-wide scale-y-[1.1] origin-top-left">
                                FEW WORDS ABOUT US<br/>
                                BY OUR
                                <span
                                    className="inline-block bg-[#ccff00] text-black px-4 pt-2 pb-0 lg:pt-3 lg:pb-1 ml-4 -rotate-[3deg] scale-y-[0.9] shadow-sm">
                                    FOUNDER
                                </span>
                            </h2>
                        </div>
                        <div className="lg:col-span-6 flex flex-col justify-end">
                            <p className="font-tenor-sans text-[14px] sm:text-[20px] leading-[1.7] text-zinc-600 text-justify">
                                We step into your business ecosystem, diagnose the friction points, and engineer
                                seamless digital architecture. From strategic restructuring to flawless frontend code,
                                we fix the systems that hold you back so you can scale without friction. <span
                                className="text-zinc-400">We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture.</span>
                            </p>
                        </div>
                    </div>

                    {/* Content Row (Quote & Portrait) */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">

                        {/* Left: Editorial Quote Block */}
                        <div
                            className="relative flex flex-col justify-center bg-white shadow-[0_8px_40px_rgba(0,0,0,0.04)] border border-zinc-50 p-8 sm:p-12 lg:p-16">

                            {/* Top Left Giant Quote */}
                            <div className="absolute top-2 sm:top-4 left-4 sm:left-8 text-zinc-200">
                                <QuoteIcon className="w-16 sm:w-24 h-16 sm:h-24 fill-current rotate-180"/>
                            </div>

                            <p className="font-tenor-sans text-[15px] sm:text-[20px] leading-[1.2] text-zinc-800 text-justify relative z-10 pt-8 sm:pt-12 pb-8 sm:pb-12">
                                At <span className="text-black italic font-test-national tracking-wide text-[25px]">Webworks Studio</span>, our
                                mission goes far beyond building premium digital products—we are here to forge the next
                                generation of self-dependent creators, thinkers, and innovators. The youth of today
                                possess immense potential, but potential without a structured ecosystem is just noise.
                                We started this studio to bridge that exact gap. By integrating raw technical logic with
                                meticulous design craft, we are creating an environment where young talent doesn&#39;t
                                just learn to follow instructions, but learns how to architect solutions. We want to
                                empower them to step away from repetitive systems and give them the tactical tools,
                                engineering mindsets, and business frameworks necessary to own their future.
                            </p>

                            {/* Bottom Right Giant Quote */}
                            <div className="absolute bottom-2 sm:bottom-4 right-4 sm:right-8 text-zinc-200">
                                <QuoteIcon className="w-16 sm:w-24 h-16 sm:h-24 fill-current"/>
                            </div>
                        </div>

                        {/* Right: Founder Portrait */}
                        <div
                            className="w-full h-full min-h-[400px] md:min-h-[700px] lg:min-h-[500px] bg-zinc-200 overflow-hidden shadow-lg border border-zinc-100 p-2 pb-12 sm:pb-16 bg-white relative">
                            {/* Polaroid-style wrapping */}
                            <div className="w-full h-full bg-zinc-100 overflow-hidden relative">
                                <img
                                    src="about-IMG/ourMissonFounder/founder-photo.png"
                                    alt="Founder of Webworks Studio"
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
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

function TabButton({text, isActive, onClick}: { text: string; isActive: boolean; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`font-sans font-black text-[12px] sm:text-[14px] tracking-widest uppercase px-6 sm:px-10 py-3 sm:py-4 rounded-full transition-all duration-300 ${
                isActive
                    ? "bg-[#ccff00] text-black shadow-md scale-105"
                    : "bg-white text-zinc-500 shadow-sm border border-zinc-100 hover:bg-zinc-50 hover:text-black"
            }`}
        >
            {text}
        </button>
    );
}

function QuoteIcon({className}: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path
                d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
        </svg>
    );
}