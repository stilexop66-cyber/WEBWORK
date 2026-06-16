import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
    const footerLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Services", href: "/services" },
        { name: "Projects", href: "/portfolio" },
        { name: "Careers", href: "/career" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <footer className="relative bg-black text-white overflow-hidden w-full max-h-auto">
            {/* ============================================================
                BACKGROUND LAYER: Stacked brand text + bold base row
            ============================================================ */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none">
                {/* Scattered floating decorative icons */}
                <div className="absolute left-[8%] bottom-[28%] hidden lg:block">
                    <svg className="w-8 h-8 text-zinc-600 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1" /><path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" /><path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" /></svg>
                </div>
                <div className="absolute left-[22%] bottom-[42%] hidden lg:block">
                    <svg className="w-7 h-7 text-zinc-600 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /><line x1="14" y1="4" x2="10" y2="20" /></svg>
                </div>
                <div className="absolute right-[22%] bottom-[45%] hidden lg:block">
                    <svg className="w-7 h-7 text-zinc-600 opacity-50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /><line x1="14" y1="4" x2="10" y2="20" /></svg>
                </div>
                <div className="absolute right-[12%] bottom-[32%] hidden lg:block">
                    <svg className="w-8 h-8 text-zinc-600 opacity-50 rotate-[-10deg]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="m12 19 7-7 3 3-7 7-3-3z" /><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" /><path d="m2 2 7.586 7.586" /><circle cx="11" cy="11" r="2" /></svg>
                </div>

                {/* Stacked brand text rows — gradual opacity fade */}
                <div className="absolute inset-x-0 top-[40%] sm:top-[35%] md:top-[43.5%] flex flex-col items-center leading-[0.85] space-y-[-4vw] sm:space-y-[-2vw] xl:space-y-[-1.5vw]">

                    <span className="font-test-national font-black text-[12vw] lg:text-[10vw] xl:text-[9vw] uppercase tracking-wide bg-linear-to-b from-white/30 via-white/15 to-black bg-clip-text text-transparent">
                        WEBWORKS STUDIO
                    </span>
                    <span className="font-test-national font-black text-[12vw] lg:text-[10vw] xl:text-[10vw] uppercase tracking-wide bg-linear-to-b from-white/50 to-black bg-clip-text text-transparent">
                        WEBWORKS STUDIO
                    </span>
                    <span className="font-test-national font-black text-[12vw] lg:text-[10vw] xl:text-[11vw] uppercase tracking-wide bg-linear-to-b from-white/70 to-black bg-clip-text text-transparent">
                        WEBWORKS STUDIO
                    </span>
                    <span className="font-test-national font-black text-[12vw] lg:text-[10vw] xl:text-[12vw] uppercase tracking-wide text-white">
                        WEBWORKS STUDIO
                    </span>
                </div>
            </div>

            {/* ============================================================
                SECTION 1: MAIN CONTENT GRID
            ============================================================ */}
            <div className="relative z-20 w-full max-w-600 mx-auto px-6 md:px-12 pt-12 md:pt-15 pb-0">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-6">

                    {/* ---- LEFT COLUMN: Contact Details (Mobile: Order 1, Desktop: Order 1) ---- */}
                    <div className="lg:col-span-3 flex flex-col gap-8 order-1 lg:order-1 text-center lg:text-left items-center lg:items-start">
                        <div className="flex flex-col gap-1.5">
                            <h3 className="font-test-national font-black text-[1.75rem] md:text-[2.25rem] lg:text-[2.5rem] leading-none uppercase tracking-wide text-white">
                                PHONE NO.
                            </h3>
                            <p className="font-tenor-sans text-zinc-400 text-[1rem] lg:text-[0.95rem] tracking-wide">+91 9051819976</p>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <h3 className="font-test-national font-black text-[1.75rem] md:text-[2.25rem] lg:text-[2.5rem] leading-none uppercase tracking-wide text-white">
                                WHATSAPP NO.
                            </h3>
                            <p className="font-tenor-sans text-zinc-400 text-[1rem] lg:text-[0.95rem] tracking-wide">+91 9051819976</p>
                        </div>
                        <div className="flex flex-col gap-1.5">
                            <h3 className="font-test-national font-black text-[1.75rem] md:text-[2.25rem] lg:text-[2.5rem] leading-none uppercase tracking-wide text-white">
                                EMAIL ID
                            </h3>
                            <p className="font-tenor-sans text-zinc-400 text-[1rem] lg:text-[0.95rem] leading-snug tracking-wide">
                                webworksstudio986<br className="hidden lg:block"/>@gmail.com
                            </p>
                        </div>
                    </div>

                    {/* ---- MIDDLE COLUMN: Philosophy Text + Artwork (Mobile: Order 2, Desktop: Order 2) ---- */}
                    <div className="lg:col-span-6 flex flex-col items-center order-2 lg:order-2">
                        <p className="font-tenor-sans text-zinc-300 leading-[1.4] lg:leading-[1.2] text-[1.1rem] sm:text-[1.25rem] lg:text-[1.5rem] max-w-md mb-12 lg:mb-10 text-center lg:text-justify px-4 lg:px-0">
                            From architecture to deployment, I ensure every layer of the technical
                            stack works in perfect harmony. The result? Flawlessly engineered,
                            high-performance digital products designed to scale your business
                            operations.
                        </p>

                        {/* Stacked Photos / Polaroid Artwork */}
                        <div className="relative w-[280px] h-[220px] sm:w-[340px] sm:h-[280px] lg:w-106 lg:h-90 flex justify-center items-center mb-12 lg:-mb-41.5">
                            {/* Floating code icon — top left */}
                            <div className="absolute -top-8 -left-8 z-30 hidden md:block">
                                <CodeBracketIcon />
                            </div>
                            {/* Floating pen-tool icon — top right */}
                            <div className="absolute -top-4 -right-8 z-30 hidden md:block">
                                <PenToolIcon />
                            </div>

                            {/* Back layer (Rotated Left) */}
                            <div className="absolute w-[80%] h-[95%] -rotate-[18deg] shadow-xl overflow-hidden rounded-sm">
                                <img src="/footer-texture.png" alt="" className="w-full h-full object-cover opacity-75" />
                            </div>
                            {/* Back layer (Center) */}
                            <div className="absolute w-[80%] h-[95%] shadow-xl overflow-hidden rounded-sm">
                                <img src="/footer-texture.png" alt="" className="w-full h-full object-cover opacity-75" />
                            </div>
                            {/* Back layer (Rotated Right) */}
                            <div className="absolute w-[80%] h-[95%] rotate-[18deg] shadow-xl overflow-hidden rounded-sm">
                                <img src="/footer-texture.png" alt="" className="w-full h-full object-cover opacity-75" />
                            </div>
                            {/* Front Main Image */}
                            <div className="absolute w-[87.5%] h-[100%] bg-black z-10 shadow-2xl flex flex-col justify-center items-center overflow-hidden border border-zinc-800 rounded-sm">
                                <img src="/footer-laptop.png" alt="Webworks Studio Project Preview" className="w-full h-full object-contain" />
                            </div>
                        </div>
                    </div>

                    {/* ---- RIGHT COLUMN: Navigation Links (Mobile: Order 3, Desktop: Order 3) ---- */}
                    <div className="lg:col-span-3 flex flex-col justify-start w-full max-w-[280px] sm:max-w-[320px] lg:max-w-55 mx-auto lg:ml-auto lg:mr-0 order-3 lg:order-3 z-20">
                        {footerLinks.map((link, index) => (
                            <Link
                                key={index}
                                href={link.href}
                                className="group flex items-center justify-between py-3 lg:py-2 border-b border-zinc-700 hover:border-[#ccff00] transition-colors duration-300"
                            >
                                <span className="font-test-national text-[1.75rem] lg:text-[2rem] leading-none tracking-wide text-white group-hover:text-[#ccff00] transition-colors duration-300">
                                    {link.name}
                                </span>
                                <ArrowUpRight className="w-[18px] h-[18px] lg:w-[16px] lg:h-[16px] text-white group-hover:text-[#ccff00] transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 stroke-[2.5]" />
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* ============================================================
                SECTION 2: SIDE RAILS + SOCIAL ICON BARS
            ============================================================ */}

            {/* MOBILE ONLY: Horizontal Social Bar (< lg) */}
            <div className="flex lg:hidden justify-center items-center gap-6 mt-16 mb-8 relative z-20">
                <SocialIcon icon={<LinkedInIcon />} />
                <SocialIcon icon={<InstagramIcon />} />
                <SocialIcon icon={<YouTubeIcon />} />
                <SocialIcon icon={<TelegramIcon />} />
            </div>

            {/* DESKTOP ONLY: Side Rails (lg+) - EXACTLY AS PROVIDED */}
            <div className="hidden lg:flex relative z-20 w-full px-6 md:px-12 mt-10 md:mt-12 justify-between items-start">
                {/* Left rail + icons */}
                <div className="relative flex flex-col items-center gap-4">
                    <div className="relative h-[120px] w-[2px] bg-white/80">
                        <div className="absolute left-6 top-2 hidden md:block">
                            <AtomIcon />
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <SocialIcon icon={<LinkedInIcon />} />
                        <SocialIcon icon={<InstagramIcon />} />
                        <SocialIcon icon={<YouTubeIcon />} />
                        <SocialIcon icon={<TelegramIcon />} />
                    </div>
                </div>

                {/* Right rail + icons */}
                <div className="relative flex flex-col items-center gap-4">
                    <div className="relative h-[120px] w-[2px] bg-white/80">
                        <div className="absolute right-6 top-2 hidden md:block">
                            <CursorArrowIcon />
                        </div>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <SocialIcon icon={<LinkedInIcon />} />
                        <SocialIcon icon={<InstagramIcon />} />
                        <SocialIcon icon={<YouTubeIcon />} />
                        <SocialIcon icon={<TelegramIcon />} />
                    </div>
                </div>
            </div>

            {/* ============================================================
                SECTION 4: BOTTOM COPYRIGHT BAR
            ============================================================ */}
            <div className="relative z-30 w-full max-w-[1400px] mx-auto px-6 md:px-12 pb-6 mt-4">
                <div className="flex flex-col sm:flex-row justify-between items-center pt-5 border-t border-zinc-800 gap-4 sm:gap-0">
                    <p className="font-serif text-zinc-500 text-[12px] sm:text-[13px] tracking-wide text-center sm:text-left">
                        @2025 WebWorks Studio. All rights reserved.
                    </p>
                    <p className="font-sans font-black text-[12px] md:text-[14px] tracking-[0.12em] uppercase flex items-center gap-1.5 text-white">
                       DESIGNED & DEVELOPED BY
                        <span className="text-[#ccff00] ml-1 "><a href="http://webworksstudio.in" className="hover:underline">WEBWORKS STUDIO</a></span>
                        <span className="text-red-500 ml-1 text-base leading-none">❤️</span>
                    </p>
                </div>
            </div>
        </footer>
    );
}

/* ================================================================
   HELPER COMPONENTS: Social Icon Wrapper & SVG Icons
================================================================ */

function SocialIcon({ icon }: { icon: React.ReactNode }) {
    return (
        <Link
            href="#"
            className="w-[32px] h-[32px] rounded-full border border-[#ccff00]/70 bg-[#ccff00] text-black flex items-center justify-center hover:bg-[#ccff00] hover:text-black transition-all duration-300 hover:scale-110 hover:shadow-[0_0_12px_rgba(204,255,0,0.3)]"
        >
            {icon}
        </Link>
    );
}

/* --- Decorative Floating Icons --- */

function CodeBracketIcon() {
    return (
        <svg className="w-7 h-7 text-zinc-400 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
            <line x1="14" y1="4" x2="10" y2="20" />
        </svg>
    );
}

function PenToolIcon() {
    return (
        <svg className="w-7 h-7 text-zinc-400 opacity-70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m12 19 7-7 3 3-7 7-3-3z" />
            <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
            <path d="m2 2 7.586 7.586" />
            <circle cx="11" cy="11" r="2" />
        </svg>
    );
}

function AtomIcon() {
    return (
        <svg className="w-7 h-7 text-zinc-400 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="1" />
            <path d="M20.2 20.2c2.04-2.03.02-7.36-4.5-11.9-4.54-4.52-9.87-6.54-11.9-4.5-2.04 2.03-.02 7.36 4.5 11.9 4.54 4.52 9.87 6.54 11.9 4.5Z" />
            <path d="M15.7 15.7c4.52-4.54 6.54-9.87 4.5-11.9-2.03-2.04-7.36-.02-11.9 4.5-4.52 4.54-6.54 9.87-4.5 11.9 2.03 2.04 7.36.02 11.9-4.5Z" />
        </svg>
    );
}

function CursorArrowIcon() {
    return (
        <svg className="w-7 h-7 text-zinc-400 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 2L11 13" />
            <path d="M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
    );
}

/* --- Social Media Icons --- */

// Precise SVGs matching the exact icons
function LinkedInIcon() {
    return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>;
}

function YouTubeIcon() {
    return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor"><path d="M21.582 6.186c-.23-.86-.908-1.538-1.768-1.768-1.56-.418-7.814-.418-7.814-.418s-6.254 0-7.814.418c-.86.23-1.538.908-1.768 1.768-.418 1.56-.418 5.814-.418 5.814s0 4.254.418 5.814c.23.86.908 1.538 1.768 1.768 1.56.418 7.814.418 7.814.418s6.254 0 7.814-.418c.86-.23 1.538-.908 1.768-1.768.418-1.56.418-5.814.418-5.814s0-4.254-.418-5.814zm-11.582 8.814v-6l5.714 3-5.714 3z"/></svg>;
}

function InstagramIcon() {
    return <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>;
}

function TelegramIcon() {
    return <svg className="w-4 h-4 pl-[2px] pt-[2px]" viewBox="0 0 24 24" fill="currentColor"><path d="M18.384 22.779c.322.228.731.285 1.107.12.374-.165.615-.523.636-.926l1.875-18.375c.032-.341-.125-.675-.417-.887-.291-.21-.676-.238-.992-.075l-20 10.375c-.347.18-.57.532-.591.921-.022.389.167.763.504 1.002l5.772 4.095 3.324-9.972-7.564 6.702 3.639 2.58 1.542-4.995 5.568 5.43c.277.27.674.379 1.042.274l4.555 3.729zm-7.616-9.141l-1.923 6.223-1.636-5.26 9.39-8.318-5.831 7.355z"/></svg>;
}