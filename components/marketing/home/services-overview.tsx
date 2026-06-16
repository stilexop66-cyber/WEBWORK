"use client";

import Link from "next/link";
import {ArrowUpRight, Star, Users, MoveRight} from "lucide-react";

export default function ServicesSection() {
    const services = [
        {
            num: "01",
            title: "WEBSITES",
            description: "A website is no longer just a digital placeholder or a passive business card; it is the definitive, high-performance architectural backbone of a modern enterprise. It exists as a living ecosystem at the absolute intersection of high-end business strategy and meticulous digital engineering."
        },
        {
            num: "02",
            title: "UI/UX",
            description: "UX Audit Consultation is a high-intensity, diagnostic deep-dive engineered to uncover the hidden friction points choking your product’s conversion and user retention. We don't rely on subjective opinions or surface-level design trends."
        },
        {
            num: "03",
            title: "SOFTWARE",
            description: "Software is the ultimate cognitive infrastructure of the modern world—a digital architecture that translates abstract human intent and complex business logic into precise, physical machine execution. It has evolved far beyond basic computer programs;"
        },
        {
            num: "04",
            title: "PRODUCT",
            description: "We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture. From strategic restructuring to flawless frontend code, we fix the systems that hold you back so you can scale without friction."
        },
    ];

    return (
        <section className="w-full bg-white flex justify-center py-10 md:py-20 relative z-10">
            {/*
                The Black Octagon Container
                Using CSS variables for the clip-path offset ensures the cuts
                scale perfectly between mobile and huge desktop monitors.
            */}
            <div
                className="w-full bg-[#050505] text-white flex flex-col items-center pt-30 md:pt-20 pb-20 px-6 md:px-12 lg:px-20 [--cut:40px] sm:[--cut:60px] md:[--cut:100px] lg:[--cut:150px]"
                style={{
                    clipPath: 'polygon(var(--cut) 0, calc(100% - var(--cut)) 0, 100% var(--cut), 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, var(--cut) 100%, 0 calc(100% - var(--cut)), 0 var(--cut))'
                } as React.CSSProperties}
            >
                {/* ========================================================
                    HEADER SECTION
                ======================================================== */}
                <div className="flex flex-col items-center text-center mb-20 w-full">
                    {/* Tagline */}
                    <div className="flex items-center gap-4 mb-8">
                        <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]"></span>
                        <span
                            className="text-zinc-300 tracking-[0.2em] text-[11px] sm:text-[13px] lg:text-[20px]  font-jetbrains-mono uppercase">
                            [2] WHAT WE HAVE GOT FOR YOU
                        </span>
                    </div>

                    {/* Massive Headline */}
                    <h2 className="font-test-national font-black text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[0.9] uppercase tracking-wide scale-y-[1.1] mb-6">
                        WHAT WE HAVE GOT FOR CLIENTS
                    </h2>

                    {/* Neon Badge */}
                    <div
                        className="bg-[#ccff00] text-black font-test-national font-black text-3xl sm:text-4xl md:text-8xl uppercase tracking-wide px-6 sm:px-8 py-2 md:py-3 rotate-[-3deg] shadow-lg mt-2 sm:mt-4 scale-y-[1.1]">
                        SERVICES
                    </div>
                </div>

                {/* ========================================================
                    2x2 SERVICES GRID
                ======================================================== */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-[1200px] mb-20">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="relative flex flex-col bg-[#191515] border border-[#DBFF9B66]/40 p-8 sm:p-10 lg:p-12 hover:border-[#ccff00]/40 transition-colors duration-500 group"
                        >
                            {/* Top Left Icon (WhatsApp Bubble Style) */}
                            <div
                                className="w-8 h-8 rounded-md bg-[#ccff00]/10 border border-[#ccff00]/20 flex items-center justify-center mb-8">
                                <WhatsappIcon className="w-4 h-4 text-[#ccff00]"/>
                            </div>

                            {/* Massive Outline Number */}
                            <div
                                className="absolute top-6 right-8 font-sans font-black text-[4rem] sm:text-[5rem] lg:text-[6rem] leading-none select-none transition-all duration-500 group-hover:scale-105 "
                                style={{
                                    WebkitTextStroke: '1px rgba(204,255,0,0.15)',
                                    color: 'transparent'
                                }}
                            >
                                {service.num}
                            </div>

                            {/* Title & Description */}
                            <h3 className="font-test-national font-black text-3xl sm:text-6xl uppercase tracking-wide scale-y-[1.1] origin-left mb-6 relative z-10">
                                {service.title}
                            </h3>

                            <p className="font-tenor-sans text-sm sm:text-[18px] text-zinc-100 leading-[1.6] mb-10 text-justify relative z-10">
                                {service.description}
                            </p>

                            {/* Tech Stack Tags (Match the exact layout from design) */}
                            <div className="flex flex-col gap-3 relative z-10">
                                <div className="flex flex-wrap gap-3">
                                    <TechTag icon={<Star className="w-3 h-3 fill-current"/>} text="REACT.JS"/>
                                    <TechTag icon={<Users className="w-3 h-3"/>} text="NODE.JS"/>
                                    <TechTag icon={<Users className="w-3 h-3"/>} text="EXPRESS.JS"/>
                                </div>
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <div className="flex flex-wrap gap-3">
                                        <TechTag icon={<Star className="w-3 h-3 fill-current"/>} text="REACT.JS"/>
                                        <TechTag icon={<Users className="w-3 h-3"/>} text="NODE.JS"/>
                                    </div>
                                    <MoveRight
                                        className="w-6 h-6 text-zinc-500 group-hover:text-[#ccff00] transition-colors group-hover:translate-x-2 duration-300 stroke-[1.5]"/>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ========================================================
                    BOTTOM CTA BUTTON
                ======================================================== */}
                <Link
                    href="/services"
                    className="group bg-[#ccff00] text-black font-test-national font-black text-xl lg:text-4xl tracking-wide uppercase px-8 pt-4 pb-3 flex items-center gap-2 hover:bg-white transition-colors"
                >
                    VIEW ALL <ArrowUpRight
                    className="w-5 h-5 stroke-[3] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"/>
                </Link>

            </div>
        </section>
    );
}

// ============================================================
// HELPER COMPONENTS
// ============================================================

function TechTag({icon, text}: { icon: React.ReactNode; text: string }) {
    return (
        <div className="flex items-center gap-1.5 border border-zinc-700/60 bg-zinc-900/30 px-2.5 py-1.5">
            <span className="text-zinc-400">{icon}</span>
            <span className="text-white text-[15px] font-test-national font-bold tracking-widest uppercase mt-[1px]">
                {text}
            </span>
        </div>
    );
}

// Custom WhatsApp SVG matching the design's tiny icon
function WhatsappIcon({className}: { className?: string }) {
    return (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
            <path
                d="M12.031 0c-6.627 0-12.031 5.405-12.031 12.034 0 2.12.548 4.184 1.59 6.008l-1.59 5.958 6.096-1.599c1.802 1.01 3.842 1.542 5.935 1.542 6.627 0 12.031-5.405 12.031-12.034 0-6.629-5.404-12.034-12.031-12.034zm-3.525 6.945c.29-.026.58.006.845.105.474.175.76.629.98 1.077.291.591.53 1.205.816 1.796.168.345.18.775-.088 1.066-.192.208-.415.385-.635.56-.22.176-.46.368-.282.72.392.775 1.002 1.433 1.71 1.944.629.455 1.341.808 2.083 1.037.336.104.697.054.912-.236.255-.34.489-.701.758-1.033.242-.298.63-.4 1-.295.666.188 1.334.375 1.996.577.34.103.59.395.632.748.067.564.088 1.139-.033 1.696-.153.714-.734 1.306-1.464 1.455-.838.172-1.7.126-2.546-.017-1.385-.23-2.696-.759-3.879-1.487-1.928-1.184-3.541-2.846-4.66-4.786-.884-1.536-1.442-3.238-1.537-4.996-.04-.733.155-1.492.65-2.025.437-.47 1.11-.643 1.73-.585z"/>
        </svg>
    );
}