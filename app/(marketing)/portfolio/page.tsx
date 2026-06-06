import { Suspense } from "react";
import PortfolioHero from "@/components/marketing/portfolio/portfolio-hero";
import CtaSection from "@/components/marketing/shared/cta-section";
import PortfolioGrid from "@/components/marketing/portfolio/portfolio-grid";
import PortfolioGridSkeleton from "@/components/marketing/portfolio/portfolio-grid-skeleton";

export const metadata = {
    title: "Our Portfolio | Webworks Studio",
    description: "Have a look at our projects. We help your brand stand out with logic-first engineering and meticulous design.",
};

export const revalidate = 3600;

export default function PortfolioPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            {/* Hero renders INSTANTLY — no DB dependency */}
            <PortfolioHero />

            {/* Grid streams in with skeleton while DB fetches */}
            <Suspense fallback={<PortfolioGridSkeleton />}>
                <PortfolioGrid />
            </Suspense>

            <CtaSection />
        </main>
    );
}