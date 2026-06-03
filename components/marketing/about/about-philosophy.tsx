export default function AboutPhilosophy() {
    return (
        <section className="w-full bg-white text-black py-20 lg:py-32 overflow-hidden flex flex-col items-center">

            {/* ========================================================
                1. MASSIVE TYPOGRAPHY STATEMENT
            ======================================================== */}
            <div className="w-full max-w-[1300px] mx-auto px-4 sm:px-6 md:px-12 mb-16 lg:mb-24 text-center">
                <h2 className="font-test-national font-black text-[1.5rem] min-[400px]:text-[1.8rem] sm:text-[2.8rem] lg:text-[3.5rem] xl:text-[4.71rem] leading-[1.6] sm:leading-[1.5] uppercase tracking-wide scale-y-[1.1] text-black">
                    WE{" "}
                    <span className="bg-[#ccff00] text-black px-2 sm:px-4 py-1 mx-1 sm:mx-2 shadow-sm">
                        BELIEVE
                    </span>{" "}
                    THAT GREATNESS LIVES AT THE INTERSECTION OF PRECISION AND PASSION.{" "}
                    <span className="bg-[#ccff00] text-black px-2 sm:px-4 py-1 mx-1 sm:mx-2 shadow-sm">
                        WEBWORKS STUDIO
                    </span>{" "}
                    DELIVERS A DUAL-EDGED ADVANTAGE: A BACKEND PURPOSELY ENGINEERED FOR{" "}
                    <span className="bg-[#ccff00] text-black px-2 sm:px-4 py-1 mx-1 sm:mx-2 shadow-sm whitespace-nowrap">
                        PEAK PERFORMANCE
                    </span>{" "}
                    AND A FRONTEND DESIGNED FOR DEEP CONNECTION. WE THINK{" "}
                    <span className="bg-[#ccff00] text-black px-2 sm:px-4 py-1 mx-1 sm:mx-2 shadow-sm">
                        STRATEGY
                    </span>.
                    <br/>
                    WE CRAFT CODE.
                </h2>
            </div>

            {/* ========================================================
                2. FADED IMAGE GRID (INFINITE SCROLL)
            ======================================================== */}
            <div className="relative w-full max-w-[1600px] mx-auto overflow-hidden group">

                {/* Left White Fade Overlay */}
                <div className="absolute top-0 left-0 bottom-0 w-16 sm:w-32 lg:w-48 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />

                {/* Right White Fade Overlay */}
                <div className="absolute top-0 right-0 bottom-0 w-16 sm:w-32 lg:w-48 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

                <div className="flex w-max transition-all">
                    {/* First Set of Images */}
                    <div className="flex items-center gap-4 sm:gap-6 px-2 sm:px-3 shrink-0 animate-marquee group-hover:[animation-play-state:paused]">
                        {[1, 2, 3, 4].map((num) => (
                            <div key={`first-${num}`} className="w-[45vw] md:w-[22vw] lg:w-[380px] aspect-[4/5] bg-zinc-100 overflow-hidden shadow-md shrink-0">
                                <img
                                    src={`about-IMG/philosophy-grid/philosophy-grid-${num}.png`}
                                    alt={`Philosophy grid image ${num}`}
                                    className={`w-full h-full object-cover ${num === 4 ? 'object-left' : ''}`}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Second Set of Images (creates the seamless infinite loop) */}
                    <div className="flex items-center gap-4 sm:gap-6 px-2 sm:px-3 shrink-0 animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
                        {[1, 2, 3, 4].map((num) => (
                            <div key={`second-${num}`} className="w-[45vw] md:w-[22vw] lg:w-[380px] aspect-[4/5] bg-zinc-100 overflow-hidden shadow-md shrink-0">
                                <img
                                    src={`about-IMG/philosophy-grid/philosophy-grid-${num}.png`}
                                    alt={`Philosophy grid image ${num}`}
                                    className={`w-full h-full object-cover ${num === 4 ? 'object-left' : ''}`}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Third Set of Images (extra buffer for large screens) */}
                    <div className="flex items-center gap-4 sm:gap-6 px-2 sm:px-3 shrink-0 animate-marquee group-hover:[animation-play-state:paused]" aria-hidden="true">
                        {[1, 2, 3, 4].map((num) => (
                            <div key={`third-${num}`} className="w-[45vw] md:w-[22vw] lg:w-[380px] aspect-[4/5] bg-zinc-100 overflow-hidden shadow-md shrink-0">
                                <img
                                    src={`about-IMG/philosophy-grid/philosophy-grid-${num}.png`}
                                    alt={`Philosophy grid image ${num}`}
                                    className={`w-full h-full object-cover ${num === 4 ? 'object-left' : ''}`}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}