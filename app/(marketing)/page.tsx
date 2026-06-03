import HeroSection from "@/components/marketing/home/hero-section";
// We will build and import these next:
import ClientLogos from "@/components/marketing/home/client-logos";
import MarqueeCTA from "@/components/marketing/shared/cta-section";
import VideoShowcase from "@/components/marketing/home/video-showcase";
import ProjectShowcase from "@/components/marketing/home/projects-showcase";
import ServicesOverview from "@/components/marketing/home/services-overview";
import AboutShowcase from "@/components/marketing/home/about-showcase";


export const metadata = {
    title: "Webworks Studio | We Build Websites That Speak",
    description:
        "We engineer flawless digital architecture. From strategic restructuring to high-performance frontend code, we fix the systems that hold you back.",
};

export default function HomePage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between w-full bg-black">
            {/* 1. The Hero Section (Overlaying the video background) */}
            <HeroSection/>

            <ClientLogos/>

            <VideoShowcase/>

            {/* 3. The Awesome Projects Grid */}
            <ProjectShowcase/>

            {/* 4. The Services Overview (4-block grid) */}
            <ServicesOverview/>


            {/* 5. The About Us Showcase */}
            <AboutShowcase/>

            {/* 2. The Dynamic Marquee CTA */}
            <MarqueeCTA/>

        </main>
    );
}