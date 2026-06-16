import { Suspense } from "react";
import CareersHero from "@/components/marketing/careers/careers-hero";
import CareersPositions from "@/components/marketing/careers/careers-positions";
import CareersPositionsSkeleton from "@/components/marketing/careers/careers-positions-skeleton";
import JsonLd from "@/components/shared/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  CAREER_KEYWORDS,
  GLOBAL_KEYWORDS,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getBreadcrumbSchema,
} from "@/lib/seo.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Careers — Join Our Team of Designers & Engineers",
  description:
    "Explore career opportunities at WebWorks Studio. We're hiring web developers, designers, and engineers in Kolkata and remote positions across India. Join a team that builds premium digital experiences for global clients.",
  keywords: [...CAREER_KEYWORDS, ...GLOBAL_KEYWORDS.slice(0, 15)],
  openGraph: {
    ...DEFAULT_OG,
    title: `Careers — Join Our Team | ${SITE_NAME}`,
    description:
      "Want to join our core team? Explore career opportunities at WebWorks Studio — Kolkata-based, globally impactful.",
    url: `${SITE_URL}/career`,
    type: "website",
  },
  twitter: {
    ...DEFAULT_TWITTER,
    title: `Careers | ${SITE_NAME}`,
    description:
      "Join WebWorks Studio — we're hiring developers, designers, and engineers. Remote & Kolkata positions.",
  },
  alternates: {
    canonical: "/career",
  },
};

export const revalidate = 3600;

export default function CareerPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
      {/* Breadcrumb JSON-LD */}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Careers", url: `${SITE_URL}/career` },
        ])}
      />

      {/* Hero renders INSTANTLY — no DB dependency */}
      <CareersHero />

      {/* Positions stream in with skeleton while DB fetches */}
      <Suspense fallback={<CareersPositionsSkeleton />}>
        <CareersPositions />
      </Suspense>
    </main>
  );
}