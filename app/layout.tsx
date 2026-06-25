import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Tenor_Sans } from "next/font/google";
import localFont from "next/font/local";
import Providers from "../components/shared/Providers";
import JsonLd from "../components/shared/JsonLd";
import FloatingSocials from "../components/marketing/floating-socials";
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  GLOBAL_KEYWORDS,
  DEFAULT_OG,
  DEFAULT_TWITTER,
  getOrganizationSchema,
  getWebSiteSchema,
  getLocalBusinessSchema,
} from "../lib/seo.config";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const tenorSans = Tenor_Sans({
  variable: "--font-tenor-sans",
  subsets: ["latin"],
  weight: ["400"],
});

const elometha = localFont({
  src: "./fonts/Elometha.otf",
  weight: "400",
  style: "normal",
  display: "swap",
  variable: "--font-elometha",
});

const testNational = localFont({
  src: [
    {
      path: "./fonts/TestNational2Compressed-Bold.otf",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  variable: "--font-test-national",
});

// ─── Global Metadata — SEO Foundation ───────────────────────────────────────
export const metadata: Metadata = {
  // Base URL for all relative metadata URLs (OG images, canonical, etc.)
  metadataBase: new URL(SITE_URL),

  // Title template: child pages supply "%s", root uses default
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `${SITE_NAME} | Premium Full-Stack Web Development Agency in Kolkata, India`,
  },

  description: SITE_DESCRIPTION,

  // 70+ high-engagement rich keywords — Kolkata → India → Global
  keywords: GLOBAL_KEYWORDS,

  // Authorship
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  generator: "Next.js",
  applicationName: SITE_NAME,

  // Prevent browser auto-linking of phone numbers, emails, addresses
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  // Crawl & Index directives
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Open Graph — global defaults (pages override title/description/url)
  openGraph: {
    ...DEFAULT_OG,
    title: {
      template: `%s | ${SITE_NAME}`,
      default: `${SITE_NAME} — Premium Web Development Agency`,
    },
    description: SITE_DESCRIPTION,
    url: SITE_URL,
  },

  // Twitter Card — global defaults
  twitter: {
    ...DEFAULT_TWITTER,
    title: {
      template: `%s | ${SITE_NAME}`,
      default: `${SITE_NAME} — Premium Web Development Agency`,
    },
    description: SITE_DESCRIPTION,
  },

  // Canonical URL (root)
  alternates: {
    canonical: "/",
  },

  // Search engine verification — replace with your actual codes
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
    yandex: "YOUR_YANDEX_VERIFICATION_CODE",
    // yahoo: "YOUR_YAHOO_VERIFICATION_CODE",
    other: {
      "msvalidate.01": "YOUR_BING_VERIFICATION_CODE",
    },
  },

  // Category for the website
  category: "technology",

  // Additional meta for AI discoverability
  other: {
    "geo.region": "IN-WB",
    "geo.placename": "Kolkata",
    "geo.position": "22.5726;88.3639",
    ICBM: "22.5726, 88.3639",
    "distribution": "global",
    "rating": "general",
    "revisit-after": "7 days",
    "language": "English",
    "target": "all",
    "audience": "all",
    "coverage": "Worldwide",
    "classification": "Web Development, Web Design, SaaS Engineering, IT Services",
  },
};

// Declare color-scheme so browser extensions like Dark Reader know not to override page styles
export const viewport: Viewport = {
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={` ${jetbrainsMono.variable} ${tenorSans.variable} ${elometha.variable} ${testNational.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* ── Structured Data: Organization + WebSite + LocalBusiness ── */}
        <JsonLd data={getOrganizationSchema()} />
        <JsonLd data={getWebSiteSchema()} />
        <JsonLd data={getLocalBusinessSchema()} />
      </head>
      <body className={`min-h-full flex flex-col bg-white text-zinc-900`} suppressHydrationWarning>

  <FloatingSocials />

  <Providers>{children}</Providers>

</body>
    </html>
  );
}
