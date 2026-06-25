import Link from "next/link";

export default function ServicesHero() {
    return (
        <section
            className="relative w-full min-h-screen flex flex-col justify-center overflow-hidden bg-[#050505] pt-32 pb-20">

            {/* 1. Background Asset Layer */}
            <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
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

            {/* 2. Floating Image - Bottom Left (Desktop Only) */}
            <div className="absolute bottom-[7%] left-[5%] lg:left-[3%] z-20 hidden lg:block">
                <div className="w-[280px] bg-white p-2 shadow-2xl rotate-[-4deg] hover:rotate-0 transition-transform duration-500 border border-zinc-200">
                    <img
                        src="hero-images/about-hero-2.png"
                        alt="Blogs Hero Section Mockup"
                        className="w-full h-50 object-cover"
                    />
                </div>
            </div>

            {/* 3. Main Content Container */}
            <div className="relative z-10 w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col justify-center">

                {/* Tagline */}
                <div className="flex items-center justify-center gap-4 mb-6">
                    <span className="h-[2px] w-10 sm:w-12 bg-[#ccff00]"></span>
                    <span
                        className="text-zinc-300 font-jetbrains-mono tracking-[0.2em] sm:tracking-[0.25em] text-xl sm:text-sm font-bold uppercase">
                        [2] WE HELP YOUR BRAND STAND OUT
                    </span>
                </div>

                {/* Massive Headline */}
                <div className="relative w-full mb-12 sm:mb-16 flex flex-col items-center text-center">
                    <h1 className="font-test-national font-black uppercase leading-[0.9] tracking-wide text-white text-[5rem] min-[400px]:text-[5.7rem] sm:text-[6.5rem] md:text-[9.5rem] lg:text-[9.5rem] scale-y-[1.1] origin-top-center">
                        HAVE A LOOK<br/>
                        AT OUR
                        <span
                            className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 lg:px-8 pt-2 sm:pt-3 lg:pt-4 pb-1 ml-3 sm:ml-4 -rotate-[3deg] scale-y-[0.9] shadow-lg align-middle sm:align-baseline">
                            SERVICES
                        </span>
                    </h1>
                </div>

                <div
    className="relative w-full flex flex-col items-center text-center max-w-[800px] z-30 mt-8 sm:mt-0 mx-auto">

    {/* The Hand-drawn Curly Arrow */}
    <div className="absolute -top-16 -left-16 sm:-top-24 sm:-left-24 w-24 sm:w-28 hidden sm:block">
        <img
            src="/hero-images/arrow.svg"
            alt="Arrow"
            className="w-full h-full object-contain rotate-[24deg]"
        />
    </div>

    <h2 className="w-full font-test-national font-bold text-2xl sm:text-3xl text-white mb-4 sm:mb-6 tracking-wide flex items-center justify-center text-center gap-2">
        Greeting, From Webworks Studio <span className="text-3xl">👋</span>
    </h2>

    <p className="font-tenor-sans text-zinc-300 text-sm sm:text-[18px] leading-[1.8] text-center">
        Great design starts with great understanding. We begin every project by aligning with your
        goals, then we craft bold, lasting experiences that leave an impression. I believe great design
        starts with truly understanding your goals. That&#39;s why we take the time to align from the
        start experiences that stick with your audience. We begin every project by aligning with your
        goals, then we craft bold, lasting experiences that leave an impression.
    </p>

</div>
            </div>
        </section>
    );
}