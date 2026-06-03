export default function AboutProcess() {
    return (
        <section className="w-full bg-[#050505] text-white py-20 lg:py-32 flex flex-col items-center overflow-hidden">

            {/* ========================================================
                1. HEADER SECTION
            ======================================================== */}
            <div className="flex flex-col items-center text-center mb-32 w-full px-6">
                {/* Tagline */}
                <div className="flex items-center gap-4 mb-8">
                    <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]"></span>
                    <span className="text-zinc-300 font-jetbrains-mono tracking-[0.2em] text-[11px] sm:text-[13px] font-bold uppercase">
                        [2] HOW WE DO IT
                    </span>
                </div>

                {/* Massive Headline */}
                <h2 className="font-test-national font-black text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[0.9] uppercase tracking-wide scale-y-[1.1] mb-6">
                    GET TO KNOW OUR ENTIRE WORK
                </h2>

                {/* Neon Badge */}
                <div className="bg-[#ccff00] text-black font-test-national font-black text-3xl sm:text-4xl md:text-8xl uppercase tracking-wide px-6 sm:px-8 py-2 md:py-3 rotate-[-3deg] shadow-lg mt-2 sm:mt-4 scale-y-[1.1]">
                    PROCESS
                </div>
            </div>

            {/* ========================================================
                2. PROCESS CARD SECTION
            ======================================================== */}
            <div className="relative w-full max-w-[1300px] mx-auto px-6 md:px-12 mt-10">

                {/* Massive Background Number */}
                <div className="absolute font-test-national -top-[12%] sm:-top-[15%] lg:-top-[26%] left-6 md:left-12 font-black text-[8rem] sm:text-[12rem] lg:text-[16rem] leading-none text-[#ccff00] select-none z-0 scale-y-[1.1] origin-bottom tracking-normal">
                    01
                </div>

                {/* Main Content Card (Warm Dark Grey) */}
                <div className="relative z-10 w-full bg-[#13110e] border border-zinc-700/50 p-6 sm:p-8 lg:p-12 xl:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch shadow-2xl">

                    {/* Left: Image Container */}
                    <div className="lg:col-span-5 h-full min-h-[300px] sm:min-h-[400px] lg:min-h-[500px] bg-zinc-800 overflow-hidden relative border border-white/5">
                        {/* Replace with your actual strategy meeting image */}
                        <img
                            src="about-IMG/process/process-strategy.png"
                            alt="Strategy Planning Meeting"
                            className="absolute inset-0 w-full h-full object-cover"
                        />
                    </div>

                    {/* Right: Content Container */}
                    <div className="lg:col-span-7 flex flex-col justify-center py-4 lg:py-8">

                        {/* Step Counter */}
                        <div className="text-[#ccff00] font-mono text-sm sm:text-base tracking-widest mb-4">
                            01/04
                        </div>

                        {/* Card Title */}
                        <h3 className="font-test-national font-black text-[3rem] sm:text-[4rem] lg:text-[4.5rem] leading-[0.9] uppercase tracking-wide scale-y-[1.1] origin-left mb-8 sm:mb-10 text-white">
                            STRATEGY
                        </h3>

                        {/* Paragraph Content */}
                        <p className="font-tenor-sans text-[13px] sm:text-[16px] leading-[1.5] text-zinc-300 text-justify mb-10 sm:mb-12">
                            At Webworks Studio, strategy is the architectural backbone of every digital transformation. We don&#39;t guess; we diagnose. Before a single line of code is written or an interface is sketched, we dive deep into your business ecosystem to uncover structural friction, map out technical dependencies, and define razor-sharp project goals. We analyze user behaviors, audit operational bottlenecks, and deconstruct complex business requirements into logical, data-driven frameworks. This phase ensures your product isn&#39;t just built beautifully, but engineered with tactical purpose aligning business logic, technology selection, and scalable product architecture
                        </p>

                        {/* Bottom Tags */}
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-auto">
                            <Tag text="UX AUDIT" />
                            <Tag text="E-COMMERCE" />
                            <Tag text="DESIGN + DEVELOPMENT" />
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}

// ============================================================
// HELPER COMPONENT FOR TAGS
// ============================================================
function Tag({ text }: { text: string }) {
    return (
        <span className="bg-[#ccff00] text-black text-[10px] sm:text-[15px] font-test-national font-black tracking-widest uppercase px-4 py-2 rounded-full shadow-sm hover:scale-105 transition-transform cursor-default">
            {text}
        </span>
    );
}