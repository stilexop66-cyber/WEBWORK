import PortfolioHero from "@/components/marketing/portfolio/portfolio-hero"
import CtaSection from "@/components/marketing/shared/cta-section";
import PortfolioGrid from "@/components/marketing/portfolio/portfolio-grid";

export const metadata = {
    title: "Our Services | Webworks Studio",
    description: "Have a look at our services. We help your brand stand out with logic-first engineering and meticulous design.",
};

export const revalidate = 3600; // Revalidate every hour

export default function ServicesPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <PortfolioHero />
            <PortfolioGrid />
            <CtaSection />
            {/* Subsequent Services sections will go here */}
        </main>
    );
}