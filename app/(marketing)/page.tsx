import HeroSection from "@/components/marketing/home/hero-section";
import ClientLogos from "@/components/marketing/home/client-logos";
import MarqueeCTA from "@/components/marketing/shared/cta-section";
import VideoShowcase from "@/components/marketing/home/video-showcase";
import ProjectShowcase from "@/components/marketing/home/projects-showcase";
import ServicesOverview from "@/components/marketing/home/services-overview";
import AboutShowcase from "@/components/marketing/home/about-showcase";
import JsonLd from "@/components/shared/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  HOME_KEYWORDS,
  GLOBAL_KEYWORDS,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getBreadcrumbSchema,
} from "@/lib/seo.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Premium Web Development Agency | Custom Websites That Convert",
  description:
    "WebWorks Studio — a premium web development agency in Kolkata, India. We engineer flawless digital architecture with React, Next.js & MongoDB. From strategic restructuring to high-performance frontend code, we build websites that speak.",
  keywords: [...HOME_KEYWORDS, ...GLOBAL_KEYWORDS.slice(0, 30)],
  openGraph: {
    ...DEFAULT_OG,
    title: "WebWorks Studio | Premium Web Development Agency — Custom Websites That Convert",
    description:
      "We engineer flawless digital architecture. From strategic restructuring to high-performance frontend code, we fix the systems that hold you back. Based in Kolkata, serving globally.",
    url: SITE_URL,
    type: "website",
  },
  twitter: {
    ...DEFAULT_TWITTER,
    title: "WebWorks Studio | Premium Web Development Agency",
    description:
      "We engineer flawless digital architecture. From strategic restructuring to high-performance frontend code, we build websites that speak.",
  },
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between w-full bg-black">
      {/* Breadcrumb JSON-LD */}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
        ])}
      />

      {/* 1. The Hero Section (Overlaying the video background) */}
      <HeroSection />

      <ClientLogos />

      <VideoShowcase />

      {/* 3. The Awesome Projects Grid */}
      <ProjectShowcase />

      {/* 4. The Services Overview (4-block grid) */}
      <ServicesOverview />

      {/* 5. The About Us Showcase */}
      <AboutShowcase />

      {/* 2. The Dynamic Marquee CTA */}
      <MarqueeCTA />
    </main>
  );
}