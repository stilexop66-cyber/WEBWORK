import AboutHero from "@/components/marketing/about/about-hero";
import AboutPhilosophy from "@/components/marketing/about/about-philosophy";
import AboutProcess from "@/components/marketing/about/about-process";
import AboutMissionFounder from "@/components/marketing/about/about-mission-founder";
import AboutTeam from "@/components/marketing/about/about-team";
import CtaSection from "@/components/marketing/shared/cta-section";


export const metadata = {
    title: "About Us | Webworks Studio",
    description: "We begin every project by aligning with your goals, then we craft bold, lasting experiences.",
};

export default function AboutPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <AboutHero />
            <AboutPhilosophy/>
            <AboutProcess/>
            <AboutMissionFounder/>
            <AboutTeam/>
            <CtaSection/>
            {/* Subsequent About sections will go here */}
        </main>
    );
}