import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// Data array for the 6 services to keep the component clean
const servicesData = [
    {
        id: "01",
        title: "WEBSITE BUILDING",
        icon: <WebsiteIcon />,
        features: [
            "E-Commerce Platforms (All Types)", "Personal Portfolio",
            "Corporate Sites", "Digital Showcase Websites",
            "SAAS Landing Page", "Product Landing Page",
            "Media, Blogs Website", "Content Publisher Website"
        ],
        desc1: "A website is no longer just a digital placeholder or a passive business card; it is the definitive, high-performance architectural backbone of a modern enterprise. It exists as a living ecosystem at the absolute intersection of high-end business strategy and meticulous digital engineering—acting as a relentless, 24/7 engine that benchmarks your brand authority, orchestrates human behavior, and transforms raw traffic into scalable, measurable growth.",
        desc2: "From minimalist creative showcases to heavy-duty transactional networks, a truly optimized website strips away operational noise. It fuses flawless frontend craft with unbreakable backend logic, turning complex data and intentional design into your ultimate, unfair competitive edge in the global digital economy.",
        tech: ["REACT.JS", "ANGULAR.JS", "NODE.JS", "EXPRESS.JS", "MONGODB", "RAZORPAY", "SQL", "AWS", "CLOUD", "DOCKER"]
    },
    {
        id: "02",
        title: "APP BUILDING",
        icon: <AppIcon />,
        features: [
            "Mobile Apps", "Desktop Apps",
            "Web Apps", "Wearable & IoT Apps",
            "Native Apps", "SaaS Applications",
            "E-Commerce Apps", "Marketplace Apps"
        ],
        desc1: "An application is the ultimate interactive engine of the modern digital landscape, transforming complex software architecture into a seamless, intuitive human experience. It transcends the passive nature of traditional web pages, acting as a highly responsive, data-driven utility engineered to solve real-world workflows in real time.",
        desc2: "Whether operating as a sleek cross-platform interface on a mobile device or a heavy-duty SaaS platform in a browser, a truly premium application eliminates technical friction, commands daily user engagement, and serves as the scalable backend infrastructure that powers modern business transformation.",
        tech: ["REACT NATIVE", "FLUTTER"]
    },
    {
        id: "03",
        title: "MARKETING",
        icon: <MarketingIcon />,
        features: [
            "Performance Marketing", "Affiliate Marketing",
            "Social Media Marketing", "Search Engine Optimization",
            "Content Marketing", "Cold Calling & Cold Emailing"
        ],
        desc1: "Marketing is no longer just about generating visibility or managing ad spend; it is the comprehensive, system-level engineering of brand authority, consumer psychology, and data-driven narratives into a high-performance growth engine. It exists as a continuous operational loop at the absolute intersection of analytical precision and creative passion—translating complex business logic and technical infrastructure into intentional, culturally resonant stories that spark deep, unforgettable human connection.",
        desc2: "True marketing completely transcends the superficial nature of simple advertising. It designs a frictionless, omni-channel ecosystem that captures raw user intent, cultivates an unbreakable community trust, and systematically transforms passive digital footprints into scalable, predictable business revenue. It is the definitive mechanism that aligns what a business builds with how the world experiences its value, serving as the ultimate accelerator for long-term market dominance.",
        tech: ["META ADS", "CRM", "GOOGLE ADS", "GOOGLE ANALYTICS", "META TITLE", "META DESCRIPTION"]
    },
    {
        id: "04",
        title: "SOFTWARE BUILDING",
        icon: <SoftwareIcon />,
        features: [
            "System Software (The Core Infrastructure)", "Application Software (The End-User Ecosystem)",
            "Programming & Development Software", "Embedded & Firmware Systems"
        ],
        desc1: "Software is the ultimate cognitive infrastructure of the modern world—a digital architecture that translates abstract human intent and complex business logic into precise, physical machine execution. It has evolved far beyond basic computer programs; software is the invisible, highly responsive fabric that orchestrates the global economy, automates complex industrial workflows, and redefines how humanity communicates, designs, and builds.",
        desc2: "From low-level system kernels that govern hardware physics to high-fidelity cloud ecosystems and predictive applications, truly exceptional software strips away manual friction. It synthesizes clean engineering frameworks with intuitive design variables, turning lines of code into dynamic, unbreakable assets that push the boundaries of human capability and scale.",
        tech: ["REACT NATIVE", "FLUTTER"]
    },
    {
        id: "05",
        title: "BRANDING",
        icon: <BrandingIcon />,
        features: [
            "Corporate Branding (The Institutional Blueprint)", "Product Branding (The Consumer Experience Hub)",
            "Personal Branding (The Voice of Authority)", "Service Branding (The Frictionless Trust Framework)"
        ],
        desc1: "Branding is the definitive, macro-level engineering of market perception and the foundational bedrock upon which all commercial authority, enterprise value, and consumer trust are built. It completely transcends the superficial execution of aesthetic components—such as logos, color palettes, grid configurations, and typographic systems. Instead, branding operates as a highly sophisticated, multi-dimensional system architecture that translates a company's raw business logic, technical capabilities, and philosophical convictions into an unforgettable, deeply resonant human experience.",
        desc2: "A truly optimized brand identity maps out the total behavioral, visual, and narrative framework of an enterprise. It forces absolute alignment across every single variable of the business ecosystem—from high-fidelity digital interfaces and product design systems to corporate messaging frameworks, customer success workflows, and organizational cultures. When executed with meticulous precision, branding systematically strips away marketplace noise, neutralizes competitive saturation, and mitigates transactional friction.",
        tech: ["PHOTOSHOP", "ADOBE ILLUSTRATOR", "CANVA"]
    },
    {
        id: "06",
        title: "UX AUDIT CONSULTATION",
        icon: <AuditIcon />,
        features: [
            "Free Business Consultation", "Free Website Audit & Guide",
            "Free Branding Audit & Guidance"
        ],
        desc1: "At Webworks Studio, our UX Audit Consultation is a high-intensity, diagnostic deep-dive engineered to uncover the hidden friction points choking your product's conversion and user retention. We don't rely on subjective opinions or surface-level design trends; we approach your digital ecosystem with clinical precision, auditing user journeys, information hierarchies, and interaction patterns against strict cognitive psychology and usability frameworks.",
        desc2: "By analyzing behavioral patterns, identifying navigation bottlenecks, and cross-referencing user friction with your core business logic, we deconstruct exactly why users drop off or fail to convert. We strip away the operational noise to deliver a definitive, data-driven optimization roadmap—equipping you with actionable, high-fidelity UI/UX recommendations and structural engineering insights needed to turn friction into a seamless, high-converting competitive edge.",
        tech: ["PHOTOSHOP", "ADOBE ILLUSTRATOR", "CANVA"]
    }
];

export default function ServicesList() {
    return (
        <section className="w-full bg-white text-black py-20 lg:py-32 flex flex-col items-center">

            {/* ========================================================
                1. HEADER SECTION
            ======================================================== */}
            <div className="flex flex-col items-center text-center mb-16 lg:mb-24 w-full px-6">
                {/* Tagline */}
                <div className="flex items-center gap-4 mb-8">
                    <span className="h-[2px] w-8 md:w-12 bg-[#ccff00]"></span>
                    <span className="text-black font-jetbrains-mono tracking-[0.2em] text-[11px] sm:text-[20px] font-bold uppercase">
                        [2] OUR SERVICES
                    </span>
                </div>

                {/* Massive Headline */}
                <h2 className="font-test-national font-black text-[2.5rem] sm:text-[4rem] md:text-[5rem] lg:text-[6rem] leading-[1] uppercase tracking-wide scale-y-[1.1] flex flex-col items-center">
                    <span>WHAT DO WE HAVE TO OFFER</span>
                    <span className="flex items-center gap-4 mt-2 sm:mt-4">
                        OUR
                        <span className="inline-block bg-[#ccff00] text-black px-4 sm:px-6 pt-2 pb-0 sm:pt-3 sm:pb-1 -rotate-[3deg] shadow-lg">
                            CLIENTS
                        </span>
                    </span>
                </h2>
            </div>

            {/* ========================================================
                2. SERVICES CARDS STACK
            ======================================================== */}
            <div className="w-full max-w-[1100px] mx-auto px-4 sm:px-6 md:px-12 flex flex-col gap-12 lg:gap-16">
                {servicesData.map((service, index) => (
                    <div
                        key={index}
                        className="bg-white text-black p-8 sm:p-12 lg:p-16 shadow-[0_8px_40px_rgba(0,0,0,0.1)] flex flex-col"
                    >
                        {/* Card Header (Title & Giant Number) */}
                        <div className="flex justify-between items-start mb-10 sm:mb-12">
                            <div className="bg-[#ccff00] flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-2 sm:py-3 shadow-sm border border-black/5 self-start">
                                {service.icon}
                                <h3 className="font-test-national font-black text-2xl sm:text-3xl md:text-6xl uppercase tracking-wide scale-y-[1.1] mt-1">
                                    {service.title}
                                </h3>
                            </div>

                            {/* Giant Gradient Number */}
                            <div className="font-test-national font-black text-[5rem] sm:text-[6rem] md:text-[8rem] leading-[0.75] tracking-normal scale-y-[1.15] origin-top bg-gradient-to-b from-[#ccff00] via-black/75 to-black bg-clip-text text-transparent select-none">
                                {service.id}
                            </div>
                        </div>

                        {/* Bullet Points Grid */}
                        <div className="grid font-jetbrains-mono grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 mb-10 sm:mb-12">
                            {service.features.map((feature, fIndex) => (
                                <div key={fIndex} className="flex items-start gap-3">
                                    <CheckCircleIcon />
                                    <span className="font-sans text-[16px] sm:text-[18px] text-zinc-800 leading-snug">
                                        {feature}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Description Paragraphs */}
                        <div className="flex flex-col gap-6 font-tenor-sans text-[14px] sm:text-[17px] leading-[1.5] text-zinc-700 text-justify mb-10 sm:mb-12">
                            <p>{service.desc1}</p>
                            <p>{service.desc2}</p>
                        </div>

                        {/* Tech Stack Section */}
                        <div className="flex flex-col mb-10">
                            <h4 className="font-test-national font-black text-3xl sm:text-6xl uppercase tracking-wide scale-y-[1.1] mb-4">
                                TECH STACK
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                                {service.tech.map((tech, tIndex) => (
                                    <div key={tIndex} className="flex items-center gap-3">
                                        <div className="w-[5px] h-[5px] bg-black"></div>
                                        <span className="font-test-national font-black text-xs sm:text-xl tracking-widest uppercase scale-y-[1.1]">
                                            {tech}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Book a Call Button */}
                        <Link
                            href="/contact"
                            className="group bg-[#ccff00] text-black font-test-national font-black text-lg sm:text-2xl tracking-wide uppercase px-6 sm:px-8 pt-3 pb-2 flex items-center gap-2 hover:bg-black hover:text-[#ccff00] transition-colors shadow-sm self-start"
                        >
                            BOOK A CALL <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </Link>
                    </div>
                ))}
            </div>

        </section>
    );
}

// ============================================================
// HELPER COMPONENTS (ICONS)
// ============================================================

function CheckCircleIcon() {
    return (
        <svg className="w-[22px] h-[22px] shrink-0 text-black mt-0.5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.486 2 2 6.486 2 12s4.486 10 10 10 10-4.486 10-10S17.514 2 12 2zm-1.999 14.413-3.713-3.705L7.7 11.292l2.299 2.295 5.294-5.294 1.414 1.414-6.706 6.706z"/>
        </svg>
    );
}

// Card Headers SVG Icons perfectly matched to your design
function WebsiteIcon() {
    return (
        <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="21" x2="16" y2="21"></line>
            <line x1="12" y1="17" x2="12" y2="21"></line>
            <line x1="2" y1="7" x2="22" y2="7"></line>
        </svg>
    );
}

function AppIcon() {
    return (
        <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1"></rect>
            <rect x="14" y="3" width="7" height="7" rx="1"></rect>
            <rect x="14" y="14" width="7" height="7" rx="1"></rect>
            <rect x="3" y="14" width="7" height="7" rx="1"></rect>
        </svg>
    );
}

function MarketingIcon() {
    return (
        <svg className="w-8 h-8 sm:w-10 sm:h-10 fill-current" viewBox="0 0 24 24">
            <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z"/>
        </svg>
    );
}

function SoftwareIcon() {
    return (
        <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
            <circle cx="8" cy="12" r="3"></circle>
            <path d="M14 12 h4"></path>
            <path d="M14 16 h4"></path>
        </svg>
    );
}

function BrandingIcon() {
    return (
        <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" ry="2"></rect>
            <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
    );
}

function AuditIcon() {
    return (
        <svg className="w-8 h-8 sm:w-10 sm:h-10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"></path>
            <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"></path>
        </svg>
    );
}