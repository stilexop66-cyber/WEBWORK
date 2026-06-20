import Link from "next/link";

export default function AboutTeam() {
    const teamMembers = [
        {
            name: "SOHOM DAS",
            role: "FOUNDER",
            image: "about-IMG/ourTeam/team-sohom.png",
            socials: {instagram: "#", linkedin: "#", facebook: "#"}
        },
        {
            name: "SNEASHIS SHIT",
            role: "CO-FOUNDER",
            image: "about-IMG/ourTeam/team-sneashis.png",
            socials: {instagram: "#", linkedin: "#", facebook: "#"}
        },
        {
            name: "SANDIPAN MAJUMDAR",
            role: "FULL STACK DEVELOPER",
            image: "about-IMG/ourTeam/team-sandipan.png",
            socials: {
                instagram: "https://www.instagram.com/dexter___03___/",
                linkedin: "https://www.linkedin.com/in/sandipan-majumder-2005-/",
                facebook: "https://www.facebook.com/sandipan.majumder.2005"
            }
        }
    ];

    return (
        <section className="w-full bg-white flex justify-center py-10 md:py-20 relative z-10">
            {/*
                The Black Octagon Container
                Using the precise CSS clip-path to slice the corners off the black background,
                revealing the white section behind it.
            */}
            <div
                className="w-full max-w-[1600px] bg-[#050505] text-white flex flex-col items-center pt-24 pb-32 px-6 md:px-12 lg:px-16"
                style={{
                    '--cut': 'clamp(40px, 6vw, 100px)',
                    clipPath: 'polygon(var(--cut) 0, calc(100% - var(--cut)) 0, 100% var(--cut), 100% calc(100% - var(--cut)), calc(100% - var(--cut)) 100%, var(--cut) 100%, 0 calc(100% - var(--cut)), 0 var(--cut))'
                } as React.CSSProperties}
            >
                {/* ========================================================
                    HEADER SECTION
                ======================================================== */}
                <div className="flex flex-col items-center text-center mb-16 lg:mb-24 w-full">
                    {/* Tagline */}
                    <div className="flex items-center gap-4 mb-8">
                        <span className="h-[2px] w-8 md:w-10 bg-[#ccff00]"></span>
                        {/* Replicating the exact text from the screenshot */}
                        <span
                            className="text-zinc-300 font-jetbrains-mono tracking-[0.2em] text-[11px] sm:text-[20px] font-bold uppercase">
                            [2] OUR MISSION
                        </span>
                    </div>

                    {/* Massive Headline */}
                    <h2 className="font-test-national font-black text-[2.5rem] sm:text-[4rem] md:text-[4.5rem] lg:text-[6rem] leading-[1.1] uppercase tracking-wide scale-y-[1.1] mb-0">
                        MEET OUR TALENTED &<br/>
                        AMAZING
                        <span
                            className="inline-block bg-[#ccff00] text-black px-4 lg:px-6 pt-2 pb-0 lg:pt-3 lg:pb-0 ml-4 lg:ml-6 -rotate-[4deg] scale-y-[0.9] shadow-lg">
                            TEAM
                        </span>
                    </h2>
                </div>

                {/* ========================================================
                    TEAM GRID SECTION
                ======================================================== */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-10 w-full">
                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="flex flex-col bg-white overflow-hidden shadow-2xl group"
                        >
                            {/* Member Portrait */}
                            <div className="w-full aspect-[4/4.5] bg-zinc-200 overflow-hidden">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105  "
                                />
                            </div>

                            {/* Member Details */}
                            <div className="flex flex-col items-center text-center pt-5 pb-5 px-6">
                                <h3 className="font-test-national font-black text-[1.6rem] sm:text-[1.8rem] lg:text-[2rem] leading-none uppercase tracking-wide scale-y-[1.15] text-black mb-2">
                                    {member.name}
                                </h3>
                                <p className="font-tenor-sans text-[12px] sm:text-[13px] text-zinc-600 tracking-widest uppercase mb-3">
                                    {member.role}
                                </p>

                                {/* Social Icons */}
                                <div className="flex items-center gap-3">
                                    <SocialIcon href={member.socials.instagram} icon={<InstagramIcon/>}/>
                                    <SocialIcon href={member.socials.linkedin} icon={<LinkedInIcon/>}/>
                                    <SocialIcon href={member.socials.facebook} icon={<FacebookIcon/>}/>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

// ============================================================
// HELPER COMPONENTS
// ============================================================

function SocialIcon({href, icon}: { href: string; icon: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="w-8 h-8 rounded-full border border-zinc-200 flex items-center justify-center text-zinc-800 hover:bg-[#ccff00] hover:border-[#ccff00] hover:scale-110 transition-all duration-300"
        >
            {icon}
        </Link>
    );
}

function InstagramIcon() {
    return (
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
             strokeLinecap="round" strokeLinejoin="round">
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
    );
}

function LinkedInIcon() {
    return (
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path
                d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
    );
}

function FacebookIcon() {
    return (
        <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
            <path
                d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/>
        </svg>
    );
}