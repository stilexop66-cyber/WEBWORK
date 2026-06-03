import Link from "next/link";

export default function AboutHero() {
    return (
        <section className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-[#050505] pt-32 pb-20">

            {/* 1. Background Asset Layer */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-204 object-cover opacity-60 mix-blend-screen"
                >
                    <source src="/videos/Hero%20BG.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-[#050505]" />
            </div>

            {/* 2. Floating Image - Top Right (Desktop Only) */}
            <div className="absolute top-[15%] right-[8%] lg:right-[12%] z-20 hidden lg:block">
                <div className="w-[320px] bg-white p-2 shadow-2xl rotate-[3deg] hover:rotate-0 transition-transform duration-500 border border-zinc-200">
                    <img
                        src="hero-images/about-hero-1.png"
                        alt="HomePage Hero Section Mockup"
                        className="w-full h-auto object-cover"
                    />
                </div>
            </div>

            {/* 3. Floating Image - Bottom Left (Desktop Only) */}
            <div className="absolute bottom-[10%] left-[5%] lg:left-[3%] z-20 hidden lg:block">
                <div className="w-[280px] bg-white p-2 shadow-2xl rotate-[-4deg] hover:rotate-0 transition-transform duration-500 border border-zinc-200">
                    <img
                        src="hero-images/about-hero-2.png"
                        alt="Blogs Hero Section Mockup"
                        className="w-full h-50 object-cover"
                    />
                </div>
            </div>

            {/* 4. Main Content Container */}
            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-center">

                {/* Tagline */}
                <div className="flex items-center gap-4 mb-6">
                    <span className="h-[2px] w-10 sm:w-12 bg-[#ccff00]"></span>
                    <span className="text-zinc-300 tracking-[0.2em] sm:tracking-[0.25em] font-jetbrains-mono text-xl sm:text-sm font-bold uppercase">
                        [1] WE HELP YOUR BRAND STAND OUT
                    </span>
                </div>

                {/* Massive Headline */}
                <div className="relative w-full mb-12 sm:mb-16">
                    <h1 className="font-test-national font-black uppercase leading-[0.9] tracking-wide text-white text-[3.8rem] min-[400px]:text-[4.5rem] sm:text-[6.5rem] md:text-[7.5rem] lg:text-[9.5rem] ">
                        WE ARE <span className="text-[#ccff00]">MORE</span><br/>
                        THAN AN
                        <span className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 lg:pt-4 pb-1 ml-3 sm:ml-4 -rotate-[3deg] scale-y-[0.9] shadow-lg align-middle sm:align-baseline">
                            AGENCY
                        </span>
                    </h1>
                </div>

                {/* Offset Paragraph Section */}
                <div className="relative w-full flex flex-col md:ml-[15%] lg:ml-[25%] max-w-[800px] z-30 mt-8 sm:mt-0">

                    {/* The Hand-drawn Curly Arrow (Absolute positioned relative to this block) */}
                    <div className="absolute -top-16 -left-16 sm:-top-24 sm:-left-24 w-16 sm:w-24 hidden sm:block">
                        <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-white rotate-[15deg]">
                            <path d="M15 10 C 5 40, 20 80, 80 80" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                            <path d="M60 65 L 82 80 L 60 95" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </div>

                    <h2 className="font-test-national font-bold text-2xl sm:text-3xl text-white mb-4 sm:mb-6 tracking-wide flex items-center gap-2">
                        Greeting, From Webworks Studio <span className="text-3xl">👋</span>
                    </h2>

                    <p className="font-tenor-sans text-zinc-300 text-sm sm:text-[18px] leading-[1.8] text-justify">
                        Great design starts with great understanding. We begin every project by aligning with your goals, then we craft bold, lasting experiences that leave an impression. I believe great design starts with truly understanding your goals. That&#39;s why we take the time to align from the start experiences that stick with your audience. We begin every project by aligning with your goals, then we craft bold, lasting experiences that leave an impression.
                    </p>
                </div>

            </div>
        </section>
    );
}