"use client";

export default function VideoShowcase() {
    // The horizontal offset used for the angled cut on the white banners
    const angleInset = "clamp(3rem, 5vw, 5rem)";

    return (
        <section className="relative w-full min-h-[60vh] md:min-h-screen bg-[#0a0a0a] flex flex-col justify-center items-center overflow-hidden py-24">

            {/* ========================================================
                1. TOP LEFT WHITE BANNER
            ======================================================== */}
            <div 
                className="absolute top-0 left-0 w-[95%] md:w-[85%] lg:w-[55%] bg-white z-20 shadow-lg"
                style={{
                    // Creates a straight top/bottom/left edge, and an angled cut on the right
                    clipPath: `polygon(0 0, 100% 0, calc(100% - ${angleInset}) 100%, 0 100%)`
                }}
            >
                <div className="pl-4 sm:pl-8 md:pl-12 py-3 md:py-5 lg:py-6 pr-[calc(clamp(3rem,5vw,5rem)+2rem)] flex items-center">
                    <h3 className="font-test-national font-black italic text-[3.5vw] sm:text-[3vw] md:text-[2.2vw] lg:text-[2vw] uppercase tracking-wider text-black flex items-center leading-none whitespace-nowrap">
                        <span className="w-[5px] h-[5px] md:w-[7px] md:h-[7px] bg-black block mr-3 md:mr-4 shrink-0" />
                        UX CONVERSION AUDIT 
                        <span className="w-[5px] h-[5px] md:w-[7px] md:h-[7px] bg-black block mx-3 md:mx-5 shrink-0" />
                        END TO END PRODUCT ENHANCEMENT
                    </h3>
                </div>
            </div>

            {/* ========================================================
                2. THE TILTED VIDEO CARD
            ======================================================== */}
            <div className="relative w-[130%] sm:w-[110%] md:w-[85%] lg:w-[70%] xl:w-[60%] aspect-[16/10] bg-zinc-900 rounded-lg md:rounded-xl shadow-2xl overflow-hidden transform rotate-[18deg] scale-100 hover:scale-105 hover:rotate-[15deg] transition-all duration-700 ease-out z-10">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover opacity-95"
                >
                    <source src="/showreel.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                {/* Subtle gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-transparent pointer-events-none z-20" />
            </div>

            {/* ========================================================
                3. BOTTOM RIGHT WHITE BANNER
            ======================================================== */}
            <div 
                className="absolute bottom-0 right-0 w-[95%] md:w-[85%] lg:w-[50%] bg-white z-20 shadow-lg"
                style={{
                    // Creates a straight top/bottom/right edge, and an angled cut on the left
                    clipPath: `polygon(${angleInset} 0, 100% 0, 100% 100%, 0 100%)`
                }}
            >
                <div className="pr-4 sm:pr-8 md:pr-12 py-3 md:py-5 lg:py-6 pl-[calc(clamp(3rem,5vw,5rem)+2rem)] flex justify-end items-center">
                    <h3 className="font-test-national font-black italic text-[3.5vw] sm:text-[3vw] md:text-[2.2vw] lg:text-[2vw] uppercase tracking-wide text-black flex items-center leading-none whitespace-nowrap">
                        <span className="w-[5px] h-[5px] md:w-[7px] md:h-[7px] bg-black block mr-3 md:mr-4 shrink-0" />
                        BRAND MARKETING
                        <span className="w-[5px] h-[5px] md:w-[7px] md:h-[7px] bg-black block mx-3 md:mx-5 shrink-0" />
                        BUSINESS CONSULTANCY & GROWTH
                    </h3>
                </div>
            </div>

        </section>
    );
}