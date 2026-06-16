import AboutHero from "@/components/marketing/about/about-hero";
import AboutPhilosophy from "@/components/marketing/about/about-philosophy";
import AboutProcess from "@/components/marketing/about/about-process";
import AboutMissionFounder from "@/components/marketing/about/about-mission-founder";
import AboutTeam from "@/components/marketing/about/about-team";
import CtaSection from "@/components/marketing/shared/cta-section";
import JsonLd from "@/components/shared/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  ABOUT_KEYWORDS,
  GLOBAL_KEYWORDS,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getBreadcrumbSchema,
} from "@/lib/seo.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us — Our Mission, Process & Team",
  description:
    "Meet WebWorks Studio — a Kolkata-based web development agency driven by logic-first engineering and bold design. Learn about our philosophy, agile process, and the team building digital experiences for clients across India and worldwide.",
  keywords: [...ABOUT_KEYWORDS, ...GLOBAL_KEYWORDS.slice(0, 20)],
  openGraph: {
    ...DEFAULT_OG,
    title: `About Us — Our Mission, Process & Team | ${SITE_NAME}`,
    description:
      "We begin every project by aligning with your goals, then we craft bold, lasting digital experiences. Based in Kolkata, serving India and the world.",
    url: `${SITE_URL}/about`,
    type: "website",
  },
  twitter: {
    ...DEFAULT_TWITTER,
    title: `About Us | ${SITE_NAME}`,
    description:
      "Meet the team behind WebWorks Studio. Logic-first engineering, bold design, transparent process.",
  },
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
      {/* Breadcrumb + AboutPage JSON-LD */}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "About", url: `${SITE_URL}/about` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${SITE_NAME}`,
          description:
            "Learn about our philosophy, agile process, and the team building premium digital experiences.",
          url: `${SITE_URL}/about`,
          mainEntity: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
          },
        }}
      />

      <AboutHero />
      <AboutPhilosophy />
      <AboutProcess />
      <AboutMissionFounder />
      <AboutTeam />
      <CtaSection />
      {/* Subsequent About sections will go here */}
    </main>
  );
}