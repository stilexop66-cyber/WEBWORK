import Link from "next/link";
import { ArrowUpRight } from "lucide-react";



export default function AboutShowcase() {
    return (
        <section className="w-full bg-white text-black py-20 lg:py-32 overflow-hidden">
            <div className="max-w-[1400px] mx-auto px-6 md:px-12">

                {/* ========================================================
                    PART 1: "WHY WE ARE DIFFERENT" / PROXIMITY
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 mb-16 lg:mb-20">

                    {/* Header Left */}
                    <div className="lg:col-span-7 flex flex-col items-start">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="h-[2px] w-12 bg-[#ccff00]"></span>
                            <span className="text-black font-jetbrains-mono tracking-[0.2em] text-[20px] font-bold uppercase">
                                [4] WHY WE ARE DIFFERENT ?
                            </span>
                        </div>

                        <h2 className="font-test-national font-black text-[3.2rem] sm:text-[4.5rem] lg:text-[5.95rem] leading-[0.9] uppercase tracking-wide scale-y-[1.1] origin-top-left">
                            HAVE A LOOK AT<br />
                            OUR AWESOME
                            <span className="inline-block bg-[#ccff00] text-black px-4 lg:px-5 pt-3 pb-1 ml-4 rotate-[4deg] scale-y-[0.9] shadow-sm">
                                PROJECTS
                            </span>
                        </h2>
                    </div>

                    {/* Header Right */}
                    <div className="lg:col-span-5 flex flex-col justify-start">
                        <p className="font-tenor-sans text-[15px] sm:text-[20px] leading-[1.6] text-zinc-600 text-justify mb-8">
                            Every great digital product eventually hits an invisible ceiling—clogged by legacy code, disjointed user journeys, and systemic friction. We don't just patch these fractures; we step into your <span className="text-zinc-400">architecture, decode the chaos, and engineer elegant, high-velocity digital ecosystems. We rebuild the foundation so your brand can move at the speed of your ambition.</span>
                        </p>

                        <Link href="/portfolio" className="group flex items-center gap-2 border-b border-black pb-1 hover:text-zinc-500 transition-colors self-start">
                            <span className="text-xs font-tenor-sans font-bold tracking-wide uppercase">View All</span>
                            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                </div>

                {/* Massive Typography Block */}
                <div className="w-full flex flex-col mb-24 lg:mb-40">
                    <span className="font-test-national font-black text-4xl sm:text-5xl lg:text-6xl tracking-wider mb-10 md:mb-15 lg:mb-20">
                        01
                    </span>
                    <h2 className="font-test-national font-black text-[18vw] lg:text-[13rem] xl:text-[15rem] leading-[0.9] uppercase tracking-wide scale-y-[1.65] scale-x-[1.5] lg:scale-x-[1.65] origin-left text-black">
                        PROXIMITY
                    </h2>
                    <div className="w-[30%] md:w-[20%] h-[3px] md:h-[4px] bg-black mt-8 md:mt-12"></div>
                </div>


                {/* ========================================================
                    PART 2: "GET TO KNOW ABOUT US"
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-12">

                    {/* Left Portrait Image */}
                    <div className="lg:col-span-5">
                        <div className="w-full aspect-[4/5] sm:aspect-square lg:aspect-[4/5] bg-zinc-100 rounded-tl-none rounded-bl-[140px] rounded-br-none rounded-tr-[100px] sm:rounded-tr-[150px] overflow-hidden shadow-xl">
                            {/* Replace with your actual portrait image */}
                            <img
                                src="home-IMG/proximity/founder-portrait.png"
                                alt="Founder Workspace"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Right Text Content */}
                    <div className="lg:col-span-7 flex flex-col items-start lg:pl-8">
                        <div className="flex items-center gap-4 mb-6">
                            <span className="h-[2px] w-12 bg-[#ccff00]"></span>
                            <span className="text-black font-jetbrains-mono tracking-[0.2em] text-[20px] font-bold uppercase">
                                [3] GET TO KNOW ABOUT US
                            </span>
                        </div>

                        <h2 className="font-test-national font-black text-[3rem] sm:text-[4rem] lg:text-[6rem] leading-[0.9] uppercase tracking-wide scale-y-[1.1] origin-top-left mb-8">
                            BRINGING YOUR DREAM<br />
                            IDEAS INTO
                            <span className="inline-block bg-[#ccff00] text-black px-4 pt-3 pb-1 ml-4 -rotate-[4deg] scale-y-[0.9] shadow-sm">
                                REALITY
                            </span>
                        </h2>

                        <p className="font-tenor-sans text-[15px] sm:text-[20px] leading-[1.6] text-zinc-700 text-justify mb-10 max-w-2xl">
                            WebWorks Studio is a dynamic website building agency specializing in creating innovative, user-friendly, and responsive websites tailored to meet the unique needs of businesses and individuals. We don’t just built screens for
                            your company, we built trust.
                        </p>

                        <Link
                            href="/about"
                            className="bg-[#ccff00] text-black font-test-national font-black text-2xl tracking-wide uppercase px-8 pt-4 pb-3 flex items-center gap-2 hover:bg-black hover:text-[#ccff00] transition-colors shadow-md"
                        >
                            KNOW US <ArrowUpRight className="w-6 h-6 stroke-[3]" />
                        </Link>
                    </div>
                </div>

                {/* ========================================================
                    PART 3: BOTTOM SPLIT (TEXT BOX & COLLAGE)
                ======================================================== */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mt-8 lg:mt-16">

                    {/* Left Info Box with Checkmarks */}
                    <div className="lg:col-span-7 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] border border-zinc-100 rounded-xl p-8 sm:p-12 flex flex-col justify-center">
                        <p className="font-tenor-sans text-[14.5px] sm:text-[17px] leading-[1.7] text-zinc-700 text-justify mb-10">
                            With a team of skilled designers, creative developers, and digital strategists, WebWorks Studio combines creative design with cutting-edge technology to deliver websites that not only look stunning but also perform seamlessly across all devices. WebWorks Studio is a modern digital agency specializing in premium UI/UX design, frontend development, and high-impact digital experiences. We blend logic-first engineering with minimalist aesthetics to build scalable web platforms and apps that don't just look stunning, but perform seamlessly. From initial wireframes to robust development, we turn complex ideas into refined, user-centric digital products.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-6">
                            <div className="flex items-start gap-3">
                                <CheckIcon />
                                <span className="font-tenor-sans font-bold text-xs sm:text-sm mt-[2px] tracking-wide">Skilled Team</span>
                            </div>
                            <div className="flex items-start gap-3 md:transform md:-translate-x-1/2">
                                <CheckIcon />
                                <span className="font-tenor-sans font-bold text-xs sm:text-sm mt-[2px] tracking-wide  sm:text-nowrap">Complete Support From Designing To Deployment</span>
                            </div>
                            <div className="flex items-start gap-3 sm:col-span-2">
                                <CheckIcon />
                                <span className="font-tenor-sans font-bold text-xs sm:text-sm mt-[2px] tracking-wide">Atleast 1 month free maintenance support</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Image Collage */}
                    <div className="lg:col-span-5 relative min-h-[400px] sm:min-h-[500px] w-full flex items-center justify-center py-12 px-6">

                        {/* The Dashed Border Box */}
                        <div className="absolute inset-y-12 inset-x-8 sm:inset-x-16 border-[2px] border-dashed border-zinc-300 rounded-lg z-0"></div>

                        {/* Top Right Floating Circles */}
                        <div className="absolute top-8 right-6 sm:right-12 flex gap-2 z-10">
                            <div className="w-5 h-5 rounded-full bg-yellow-400"></div>
                            <div className="w-5 h-5 rounded-full bg-emerald-400"></div>
                        </div>

                        {/* Bottom Left Floating Circles */}
                        <div className="absolute bottom-8 left-6 sm:left-12 flex gap-2 z-10">
                            <div className="w-5 h-5 rounded-full bg-yellow-400"></div>
                            <div className="w-5 h-5 rounded-full bg-emerald-400"></div>
                        </div>

                        {/* Collage Image 1 (Headphones / Monitor) */}
                        <div className="absolute top-[1%] left-[5%] sm:left-[10%] w-[44%] h-[80%] z-20 shadow-xl bg-zinc-200 overflow-hidden border-4 border-none">
                            <img src="home-IMG/proximity/collage-1.png" alt="Developer at work" className="w-full h-full object-cover" />
                        </div>

                        {/* Collage Image 2 (Office Interior) */}
                        <div className="absolute bottom-[1%] right-[5%] sm:right-[0%] w-[45%] h-[80%] z-30 shadow-xl bg-zinc-300 overflow-hidden border-4 border-none">
                            <img src="home-IMG/proximity/collage-2.png" alt="Office workspace" className="w-full h-full object-cover" />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}

// ============================================================
// HELPER COMPONENT FOR CUSTOM CHECKMARK
// ============================================================
function CheckIcon() {
    return (
        <svg className="w-5 h-5 shrink-0 text-black" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1.999 14.413-3.713-3.705L7.7 11.292l2.299 2.295 5.294-5.294 1.414 1.414-6.706 6.706z"/>
        </svg>
    );
}