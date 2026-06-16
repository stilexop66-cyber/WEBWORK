import { Suspense } from "react";
import PortfolioHero from "@/components/marketing/portfolio/portfolio-hero";
import CtaSection from "@/components/marketing/shared/cta-section";
import PortfolioGrid from "@/components/marketing/portfolio/portfolio-grid";
import PortfolioGridSkeleton from "@/components/marketing/portfolio/portfolio-grid-skeleton";
import JsonLd from "@/components/shared/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  PORTFOLIO_KEYWORDS,
  GLOBAL_KEYWORDS,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getBreadcrumbSchema,
} from "@/lib/seo.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Portfolio | Case Studies & Featured Projects",
  description:
    "Browse our portfolio of premium web design and development projects. From SaaS platforms to ecommerce stores, see how WebWorks Studio delivers high-converting digital experiences for clients in Kolkata, across India, and worldwide.",
  keywords: [...PORTFOLIO_KEYWORDS, ...GLOBAL_KEYWORDS.slice(0, 20)],
  openGraph: {
    ...DEFAULT_OG,
    title: `Our Portfolio | Case Studies & Featured Projects | ${SITE_NAME}`,
    description:
      "Explore our featured web development projects and case studies. Logic-first engineering meets meticulous design.",
    url: `${SITE_URL}/portfolio`,
    type: "website",
  },
  twitter: {
    ...DEFAULT_TWITTER,
    title: `Our Portfolio | ${SITE_NAME}`,
    description:
      "Browse our premium web design and development case studies — SaaS, ecommerce, branding, and more.",
  },
  alternates: {
    canonical: "/portfolio",
  },
};

export const revalidate = 3600;

export default function PortfolioPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start w-full bg-[#050505]">
      {/* Breadcrumb + CollectionPage JSON-LD */}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Portfolio", url: `${SITE_URL}/portfolio` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: `Portfolio | ${SITE_NAME}`,
          description:
            "A curated collection of our best web development projects and case studies.",
          url: `${SITE_URL}/portfolio`,
          mainEntity: {
            "@type": "ItemList",
            name: "Featured Projects",
            description: "Web design and development portfolio showcase",
          },
        }}
      />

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