import ServicesHero from "@/components/marketing/services/services-hero";
import ServicesList from "@/components/marketing/services/services-list";
import CtaSection from "@/components/marketing/shared/cta-section";
import JsonLd from "@/components/shared/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  SERVICES_KEYWORDS,
  GLOBAL_KEYWORDS,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getServiceSchema,
  getBreadcrumbSchema,
} from "@/lib/seo.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Web Design, Full-Stack Dev & SaaS Engineering",
  description:
    "Explore our services: custom website design, full-stack web development, SaaS engineering, UI/UX design, ecommerce solutions, and API integration. WebWorks Studio — Kolkata-based agency delivering worldwide.",
  keywords: [...SERVICES_KEYWORDS, ...GLOBAL_KEYWORDS.slice(0, 25)],
  openGraph: {
    ...DEFAULT_OG,
    title: `Our Services | Web Design, Full-Stack Dev & SaaS Engineering | ${SITE_NAME}`,
    description:
      "Custom website design, full-stack development, SaaS engineering, and UI/UX. We help your brand stand out with logic-first engineering and meticulous design.",
    url: `${SITE_URL}/services`,
    type: "website",
  },
  twitter: {
    ...DEFAULT_TWITTER,
    title: `Our Services | ${SITE_NAME}`,
    description:
      "Web Design, Full-Stack Development, SaaS Engineering, UI/UX Design — from Kolkata to the world.",
  },
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
      {/* Breadcrumb JSON-LD */}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Services", url: `${SITE_URL}/services` },
        ])}
      />

      {/* Service schema for each core offering */}
      <JsonLd
        data={[
          getServiceSchema(
            "Custom Website Design",
            "Bespoke, responsive website designs crafted for maximum visual impact and conversion.",
            `${SITE_URL}/services`
          ),
          getServiceSchema(
            "Full-Stack Web Development",
            "End-to-end web application development with React, Next.js, Node.js, and MongoDB.",
            `${SITE_URL}/services`
          ),
          getServiceSchema(
            "SaaS Product Engineering",
            "Scalable SaaS platform development from MVP to enterprise — architecture, API, and deployment.",
            `${SITE_URL}/services`
          ),
          getServiceSchema(
            "UI/UX Design",
            "User-centered design that drives engagement and conversion through research-backed interfaces.",
            `${SITE_URL}/services`
          ),
        ]}
      />

      <ServicesHero />
      <ServicesList />
      <CtaSection />
      {/* Subsequent Services sections will go here */}
    </main>
  );
}