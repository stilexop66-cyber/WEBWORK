import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function ContactHero() {
    return (
        <section className="relative w-full  min-h-screen flex flex-col justify-center bg-[#050505] pt-32 pb-10">

            {/* ========================================================
                1. BACKGROUND ASSET LAYER
            ======================================================== */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none overflow-hidden">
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

            {/* ========================================================
                2. FLOATING IMAGE (Desktop Only)
            ======================================================== */}
            <div className="absolute top-[20%] lg:top-[25%] right-[5%] lg:right-[5%] z-20 hidden lg:block">
                <div className="w-[250px] bg-white p-2 shadow-2xl rotate-[4deg] hover:rotate-0 transition-transform duration-500 border border-zinc-200">
                    <img
                        src="hero-images/about-hero-1.png"
                        alt="HomePage Hero Section Mockup"
                        className="w-full h-50 object-cover"
                    />
                </div>
            </div>

            {/* ========================================================
                3. MAIN CONTENT CONTAINER
            ======================================================== */}
            <div className="relative z-10 w-full max-w-[1200px] mx-auto px-10 sm:px-20 md:px-12 flex flex-col items-center">

                {/* --- TOP: Eyebrow & Massive Headline --- */}
                <div className="flex flex-col items-center w-full mb-16 lg:mb-16">
                    {/* Tagline */}
                    <div className="flex items-center gap-4 mb-1">
                        <span className="h-[2px] w-10 sm:w-12 bg-[#ccff00]"></span>
                        <span className="text-zinc-300 font-jetbrains-mono tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm font-bold uppercase">
                            OUR CONTACT
                        </span>
                    </div>

                    {/* Massive Headline */}
                    <h1 className="font-test-national font-black uppercase leading-[1] tracking-wide text-white text-[4.8rem] min-[400px]:text-[5.1rem] sm:text-[6.5rem] md:text-[9.5rem] lg:text-[9.5rem] flex flex-col items-start ">
                        <span className="sm:-ml-0 lg:-ml-10">
                            HAVE AN <span className="text-[#ccff00]">IDEA?</span>
                        </span>
                        <span className="flex items-start gap-4 mt-2 sm:mt-4">
                            LET&#39;S
                            <span className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 lg:pt-4 pb-0 sm:pb-1 -rotate-[4deg] shadow-lg align-middle">
                                CONNECT
                            </span>
                        </span>
                    </h1>
                </div>

                {/* --- BOTTOM: Split Paragraphs & Curly Arrow --- */}
                <div className="relative w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 mt-4 sm:mt-0">

                    {/* Left Column */}
                    <div className="flex flex-col items-start justify-start">
                        <p className="font-tenor-sans text-zinc-300 text-sm sm:text-[18px] leading-[1.5] text-justify mb-8">
                            We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture. From strategic restructuring to flawless frontend code, we fix the systems that hold you back so you can scale without friction. We step into your business ecosystem, diagnose the friction points, and engineer seamless digital architecture.
                        </p>

                        <Link href="/portfolio" className="group flex items-center gap-2 border-b border-white pb-1 hover:text-[#ccff00] hover:border-[#ccff00] transition-colors self-start text-white">
                            <span className="text-sm font-bold font-tenor-sans tracking-wide">Our Projects</span>
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>

                    {/* Center Curly Arrow (Absolute Positioning) */}
                    <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 sm:w-24 hidden lg:block z-40">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white rotate-[-10deg]">
                            <path d="M10 20 C 40 80, 70 80, 90 40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M70 45 L 90 40 L 95 60" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>

                    {/* Right Column */}
                    <div className="flex flex-col items-start lg:pl-4">
                        <h2 className="font-test-national font-bold text-2xl sm:text-4xl text-white mb-4 sm:mb-6 tracking-wide flex items-center gap-2">
                            Greeting, From Webworks Studio <span className="text-3xl">👋</span>
                        </h2>

                        <p className="font-tenor-sans text-zinc-300 text-sm sm:text-[18px] leading-[1.5] text-justify">
                            Great design starts with great understanding. We begin every project by aligning with your goals, then we craft bold, lasting experiences that leave an impression. I believe great design starts with truly understanding your goals.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}