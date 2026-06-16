import ContactHero from "@/components/marketing/contact/contact-hero";
import ContactForm from "@/components/marketing/contact/contact-form";
import JsonLd from "@/components/shared/JsonLd";
import {
  SITE_URL,
  SITE_NAME,
  CONTACT_KEYWORDS,
  GLOBAL_KEYWORDS,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getBreadcrumbSchema,
} from "@/lib/seo.config";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Get a Free Quote for Your Project",
  description:
    "Ready to build something incredible? Contact WebWorks Studio for a free consultation and project quote. Based in Kolkata, India — we work with clients across India and globally. Fill out the form and our team will get in touch within 24 hours.",
  keywords: [...CONTACT_KEYWORDS, ...GLOBAL_KEYWORDS.slice(0, 15)],
  openGraph: {
    ...DEFAULT_OG,
    title: `Contact Us — Get a Free Quote | ${SITE_NAME}`,
    description:
      "Have an idea? Let's connect. Get a free project consultation from our team in Kolkata, India.",
    url: `${SITE_URL}/contact`,
    type: "website",
  },
  twitter: {
    ...DEFAULT_TWITTER,
    title: `Contact Us | ${SITE_NAME}`,
    description:
      "Get a free web development quote. Fill out the form and our team will respond within 24 hours.",
  },
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start w-full bg-white">
      {/* Breadcrumb + ContactPage JSON-LD */}
      <JsonLd
        data={getBreadcrumbSchema([
          { name: "Home", url: SITE_URL },
          { name: "Contact", url: `${SITE_URL}/contact` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${SITE_NAME}`,
          description:
            "Get in touch with our team for a free consultation and project quote.",
          url: `${SITE_URL}/contact`,
          mainEntity: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            contactPoint: {
              "@type": "ContactPoint",
              contactType: "customer service",
              url: `${SITE_URL}/contact`,
              availableLanguage: ["English", "Hindi", "Bengali"],
              areaServed: ["Kolkata", "India", "Worldwide"],
            },
          },
        }}
      />

      <ContactHero />
      <ContactForm />
      {/* Footer component handles the bottom of the page automatically if it's in your layout.tsx */}
    </main>
  );
}