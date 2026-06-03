import ServicesHero from "@/components/marketing/services/services-hero";
import ServicesList from "@/components/marketing/services/services-list";
import CtaSection from "@/components/marketing/shared/cta-section";


export const metadata = {
    title: "Our Services | Webworks Studio",
    description: "Have a look at our services. We help your brand stand out with logic-first engineering and meticulous design.",
};

export default function ServicesPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
            <ServicesHero />
            <ServicesList />
            <CtaSection />
            {/* Subsequent Services sections will go here */}
        </main>
    );
}