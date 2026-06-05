import CareersHero from "@/components/marketing/careers/careers-hero";
import CareersPositions from "@/components/marketing/careers/careers-positions";

export const metadata = {
    title: "Careers | Webworks Studio",
    description: "Want to join our core team? Explore career opportunities at Webworks Studio.",
};

export const revalidate = 3600; // Revalidate every hour

export default function CareerPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <CareersHero />
            <CareersPositions />
        </main>
    );
}