import { Suspense } from "react";
import CareersHero from "@/components/marketing/careers/careers-hero";
import CareersPositions from "@/components/marketing/careers/careers-positions";
import CareersPositionsSkeleton from "@/components/marketing/careers/careers-positions-skeleton";

export const metadata = {
    title: "Careers | Webworks Studio",
    description: "Want to join our core team? Explore career opportunities at Webworks Studio.",
};

export const revalidate = 3600;

export default function CareerPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            {/* Hero renders INSTANTLY — no DB dependency */}
            <CareersHero />

            {/* Positions stream in with skeleton while DB fetches */}
            <Suspense fallback={<CareersPositionsSkeleton />}>
                <CareersPositions />
            </Suspense>
        </main>
    );
}