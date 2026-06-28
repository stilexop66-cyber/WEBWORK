// ─── Central SEO Configuration ──────────────────────────────────────────────
// Single source of truth for all SEO constants, keywords, and structured data.
// Every page imports from here to guarantee consistency.

// ─── Site-Wide Constants ────────────────────────────────────────────────────
export const SITE_URL = "https://webworksstudio.com";
export const SITE_NAME = "WebWorks Studio";
export const SITE_DESCRIPTION =
  "Premium full-stack web development agency based in Kolkata, India — delivering bespoke digital design, SaaS engineering, and high-performance web architectures to clients worldwide.";

// ─── Global Keywords (Kolkata → India → Global) ─────────────────────────────
// Layered geo-targeting: hyper-local first, then national, then international.
export const GLOBAL_KEYWORDS: string[] = [
  // ── Kolkata / Local ──
  "web development company in Kolkata",
  "web design agency Kolkata",
  "best web developer in Kolkata",
  "website design Kolkata",
  "IT company Kolkata",
  "software development Kolkata",
  "Kolkata web agency",
  "app development Kolkata",
  "top web design company Kolkata",

  // ── India / National ──
  "web development company India",
  "best web design agency India",
  "top web development company in India",
  "hire Indian web developer",
  "web development services India",
  "Indian IT services company",
  "affordable web development India",
  "ecommerce website development India",
  "custom software development India",
  "startup web development India",

  // ── Global / International ──
  "web development agency",
  "custom website development",
  "full-stack web development",
  "SaaS development company",
  "UI UX design agency",
  "React development agency",
  "Next.js development company",
  "premium web design agency",
  "web application development",
  "responsive web design services",

  // ── Service-Specific ──
  "custom website design",
  "ecommerce website development",
  "progressive web app development",
  "headless CMS development",
  "API integration services",
  "website redesign services",
  "landing page design",
  "SaaS product development",
  "startup MVP development",
  "enterprise web solutions",

  // ── Tech-Stack ──
  "Next.js web application",
  "React frontend development",
  "Node.js backend development",
  "MongoDB database solutions",
  "Tailwind CSS design",
  "TypeScript development",
  "MERN stack development",
  "Vercel deployment",
  "serverless web applications",
  "JAMstack development",

  // ── Buyer Intent / Long-Tail ──
  "hire web developer for startup",
  "best web design agency for SaaS",
  "high-converting website design",
  "website development for small business",
  "modern website redesign",
  "premium web development services",
  "affordable custom website",
  "professional web design services",
  "brand identity design",
  "creative digital agency",

  // ── Niche / Authority ──
  "bespoke web development",
  "award-winning web design",
  "web design studio",
  "digital agency portfolio",
  "freelance web developer",
  "creative web agency",
  "performance-optimized websites",
  "SEO-friendly web development",
  "mobile-first web development",
  "conversion-focused web design",
];

// ─── Per-Page Keyword Banks ─────────────────────────────────────────────────

export const HOME_KEYWORDS: string[] = [
  "premium web development agency",
  "custom websites that convert",
  "full-stack web development services",
  "hire web development agency",
  "modern website design",
  "React Next.js agency",
  "web development company Kolkata India",
  "high-performance web applications",
  "digital transformation agency",
  "website development experts",
];

export const ABOUT_KEYWORDS: string[] = [
  "about web development agency",
  "web design team Kolkata",
  "design philosophy",
  "agile development process",
  "founder-led web agency",
  "web development studio story",
  "creative technology team India",
  "experienced web developers",
  "mission-driven design agency",
  "transparent development process",
];

export const SERVICES_KEYWORDS: string[] = [
  "web design services",
  "full-stack development services",
  "SaaS engineering services",
  "UI UX design services",
  "ecommerce solutions",
  "API integration services",
  "website performance optimization",
  "website maintenance services",
  "branding and identity design",
  "mobile responsive design",
  "cloud hosting solutions",
  "custom CMS development",
];

export const PORTFOLIO_KEYWORDS: string[] = [
  "web design portfolio",
  "case studies web development",
  "client projects showcase",
  "React portfolio projects",
  "web agency work samples",
  "best website designs",
  "featured web projects India",
  "creative web design examples",
  "SaaS project showcase",
  "ecommerce case studies",
];

export const CONTACT_KEYWORDS: string[] = [
  "contact web development agency",
  "get a free quote web design",
  "hire web developer",
  "web design inquiry",
  "request website proposal",
  "contact web agency Kolkata",
  "web development consultation",
  "project discussion web agency",
  "free website audit",
  "web development estimate",
];

export const CAREER_KEYWORDS: string[] = [
  "web developer jobs",
  "design career opportunities",
  "remote tech jobs India",
  "frontend engineer position",
  "React developer job",
  "web development internship",
  "join web agency team",
  "IT jobs Kolkata",
  "creative agency careers",
  "full-stack developer hiring",
];

// ─── Default OpenGraph Config ───────────────────────────────────────────────
export const DEFAULT_OG = {
  siteName: SITE_NAME,
  locale: "en_US",
  type: "website" as const,
  images: [
    {
      url: `${SITE_URL}/og-image.png`,
      width: 1200,
      height: 630,
      alt: "WebWorks Studio | Premium Web Development Agency in Kolkata, India",
      type: "image/png",
    },
  ],
};

// ─── Default Twitter Card Config ────────────────────────────────────────────
export const DEFAULT_TWITTER = {
  card: "summary_large_image" as const,
  site: "@webworksstudio",
  creator: "@webworksstudio",
  images: [`${SITE_URL}/og-image.png`],
};

// ─── JSON-LD Structured Data Generators ─────────────────────────────────────

/** Organization schema — appears sitewide */
export function getOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    description: SITE_DESCRIPTION,
    foundingDate: "2024",
    sameAs: [
      "https://www.linkedin.com/company/webworks-studio3",
      "https://www.instagram.com/studiowebworks",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      addressCountry: "IN",
    },
    areaServed: [
      {
        "@type": "City",
        name: "Kolkata",
      },
      {
        "@type": "Country",
        name: "India",
      },
      {
        "@type": "Place",
        name: "Worldwide",
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      url: `${SITE_URL}/contact`,
      availableLanguage: ["English", "Hindi", "Bengali"],
    },
    knowsAbout: [
      "Web Development",
      "Web Design",
      "SaaS Engineering",
      "UI/UX Design",
      "React",
      "Next.js",
      "Full-Stack Development",
      "E-Commerce Development",
      "Progressive Web Apps",
      "API Development",
    ],
  };
}

/** WebSite schema with search action (sitelinks search box) */
export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/portfolio?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en",
  };
}

/** LocalBusiness schema — Kolkata-based agency */
export function getLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}/og-image.png`,
    description: SITE_DESCRIPTION,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Kolkata",
      addressRegion: "West Bengal",
      postalCode: "700001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 22.5726,
      longitude: 88.3639,
    },
    areaServed: [
      { "@type": "City", name: "Kolkata" },
      { "@type": "State", name: "West Bengal" },
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
    serviceType: [
      "Web Development",
      "Web Design",
      "SaaS Development",
      "UI/UX Design",
      "E-Commerce Development",
      "Mobile App Development",
    ],
    priceRange: "$$",
    openingHours: "Mo-Fr 10:00-19:00",
    knowsLanguage: ["en", "hi", "bn"],
  };
}

/** Service schema for the services page */
export function getServiceSchema(
  name: string,
  description: string,
  url: string
) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: name,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    description,
    url,
    areaServed: [
      { "@type": "City", name: "Kolkata" },
      { "@type": "Country", name: "India" },
      { "@type": "Place", name: "Worldwide" },
    ],
  };
}

/** CreativeWork schema for individual portfolio projects */
export function getProjectSchema(project: {
  title: string;
  description: string;
  slug: string;
  coverImage: string;
  client?: string;
  techStack?: string[];
  datePublished?: string;
  liveUrl?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url: `${SITE_URL}/portfolio/${project.slug}`,
    image: project.coverImage,
    creator: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    ...(project.client && {
      accountablePerson: { "@type": "Organization", name: project.client },
    }),
    ...(project.techStack && { keywords: project.techStack.join(", ") }),
    ...(project.datePublished && { datePublished: project.datePublished }),
    ...(project.liveUrl && {
      mainEntityOfPage: { "@type": "WebPage", url: project.liveUrl },
    }),
  };
}

/** JobPosting schema — powers Google Jobs integration */
export function getJobPostingSchema(job: {
  title: string;
  description: string;        // full HTML job description (requirements + responsibilities)
  overview: string;           // short summary (used as fallback description)
  slug: string;
  location: string;
  type: string;
  datePosted: string;
  deadline?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryCurrency?: string;
  salaryPeriod?: string;
  skills?: string[];          // skill tags for keyword matching
  experienceLevel?: string;   // e.g. "Mid", "Senior"
  department?: string;        // e.g. "Engineering", "Design"
}) {
  const isRemote = job.location.toLowerCase().includes("remote") ||
    job.location.toLowerCase().includes("hybrid");

  // Strip HTML tags for plain-text description Google prefers
  const stripHtml = (html: string) =>
    html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

  // Use full description if available, fall back to overview
  const fullDescription = job.description
    ? stripHtml(job.description)
    : stripHtml(job.overview);

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "JobPosting",

    // ── Core Identity ──
    title: job.title,
    description: fullDescription,
    url: `${SITE_URL}/career/${job.slug}`,
    datePosted: job.datePosted,

    // ── Unique identifier — required by Google ──
    identifier: {
      "@type": "PropertyValue",
      name: SITE_NAME,
      value: job.slug,
    },

    // ── Direct apply badge — shown in Google Jobs ──
    directApply: true,

    // ── Hiring company with full social profile ──
    hiringOrganization: {
      "@type": "Organization",
      name: SITE_NAME,
      sameAs: [
        SITE_URL,
        "https://www.linkedin.com/company/webworks-studio3",
        "https://www.instagram.com/studiowebworks",
      ],
      logo: `${SITE_URL}/icon.svg`,
    },

    // ── Location ──
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: isRemote ? "Kolkata" : job.location,
        addressRegion: "West Bengal",
        addressCountry: "IN",
      },
    },

    // ── Remote / Hybrid badge ──
    ...(isRemote && {
      jobLocationType: "TELECOMMUTE",
      applicantLocationRequirements: {
        "@type": "Country",
        name: "India",
      },
    }),

    // ── Employment type ──
    employmentType: job.type.toUpperCase().replace("-", "_"),
  };

  // ── Deadline ──
  if (job.deadline) {
    schema.validThrough = job.deadline;
  }

  // ── Salary ──
  if (job.salaryMin || job.salaryMax) {
    schema.baseSalary = {
      "@type": "MonetaryAmount",
      currency: job.salaryCurrency || "INR",
      value: {
        "@type": "QuantitativeValue",
        ...(job.salaryMin && { minValue: job.salaryMin }),
        ...(job.salaryMax && { maxValue: job.salaryMax }),
        unitText:
          job.salaryPeriod?.toUpperCase() === "YEARLY"
            ? "YEAR"
            : job.salaryPeriod?.toUpperCase() === "MONTHLY"
              ? "MONTH"
              : "HOUR",
      },
    };
  }

  // ── Skills → keyword matching ──
  if (job.skills && job.skills.length > 0) {
    schema.skills = job.skills.join(", ");
  }

  // ── Department → occupational category ──
  if (job.department) {
    schema.occupationalCategory = job.department;
  }

  // ── Experience level ──
  if (job.experienceLevel) {
    schema.experienceRequirements = {
      "@type": "OccupationalExperienceRequirements",
      monthsOfExperience:
        job.experienceLevel === "Entry" ? 0
        : job.experienceLevel === "Mid" ? 24
        : job.experienceLevel === "Senior" ? 60
        : job.experienceLevel === "Lead" ? 96
        : 120, // Executive
    };
  }

  return schema;
}

/** BreadcrumbList schema */
export function getBreadcrumbSchema(
  items: { name: string; url: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
