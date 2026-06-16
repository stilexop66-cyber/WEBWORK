import Link from "next/link";
import Image from "next/image";
import aboutHero1 from "../../../public/hero-images/about-hero-1.png";

export default function CareersHero() {
    return (
        <section className="relative w-full min-h-screen flex flex-col justify-center bg-[#050505] pt-32 pb-20">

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
            <div className="absolute bottom-[10%] left-[5%] lg:left-[4%] z-20 hidden lg:block">
                <div className="w-[280px] bg-white p-2 shadow-2xl rotate-[-4deg] hover:rotate-0 transition-transform duration-500 border border-zinc-200">
                    <Image
                        src={aboutHero1}
                        alt="Project Showcase Mockup"
                        className="w-full h-50 object-cover"
                    />
                </div>
            </div>

            {/* ========================================================
                3. MAIN CONTENT CONTAINER
            ======================================================== */}
            <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-12 flex flex-col justify-center">

                {/* Tagline / Eyebrow */}
                <div className="flex items-center gap-4 mb-6 lg:ml-[40%]">
                    <span className="h-[2px] w-10 sm:w-12 bg-[#ccff00]"></span>
                    <span className="text-zinc-300 font-jetbrains-mono tracking-[0.2em] sm:tracking-[0.25em] text-xs sm:text-sm font-bold uppercase">
                        OUR CAREERS
                    </span>
                </div>

                {/* Massive Headline */}
                <div className="relative w-full mb-12 sm:mb-16 flex flex-col lg:ml-[10%] lg:left-10">
                    <h1 className="font-test-national font-black uppercase leading-[1] tracking-wide text-white text-[5rem] min-[400px]:text-[5.7rem] sm:text-[6.5rem] md:text-[9.5rem] lg:text-[9.5rem]">
                        WANT TO JOIN<br/>
                        OUR
                        <span className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 lg:pt-4 pb-1 ml-3 sm:ml-5 -rotate-[3deg] shadow-lg align-middle sm:align-baseline">
                            CORE TEAM
                        </span>
                    </h1>
                </div>

                {/* Offset Paragraph Section */}
                <div className="relative w-full flex flex-col md:ml-[5%] lg:ml-[25%] max-w-[800px] z-30 mt-8 sm:mt-0">

                    {/* The Hand-drawn Curly Arrow */}
                    <div className="absolute -top-16 -left-16 lg:-top-24 lg:-left-24 md:-left-20 w-16 sm:w-24 hidden sm:block">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white rotate-[15deg]">
                            <path d="M15 10 C 5 40, 20 80, 80 80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M60 65 L 82 80 L 60 95" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>

                    <h2 className="font-test-national font-bold text-2xl sm:text-3xl text-white mb-4 sm:mb-6 tracking-wide flex items-center gap-2">
                        Greeting, From Webworks Studio <span className="text-3xl">👋</span>
                    </h2>

                    <p className="font-tenor-sans text-zinc-300 text-sm sm:text-[16px] leading-[1.8] text-justify text-wrap">
                        Great design starts with great understanding. We begin every project by aligning with your goals, then we craft bold, lasting experiences that leave an impression. I believe great design starts with truly understanding your goals. That's why we take the time to align from the start experiences that stick with your audience. We begin every project by aligning with your goals, then we craft bold, lasting experiences that leave an impression.
                    </p>
                </div>

            </div>
        </section>
    );
}