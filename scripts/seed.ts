/**
 * WebWorks Studio — Complete Database Seed Script
 * ─────────────────────────────────────────────────
 * Seeds: Admin, Projects (portfolio), Jobs (careers)
 *
 * Usage:
 *   npx tsx scripts/seed.ts
 *
 * Environment variables required (from .env.local):
 *   MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import * as dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load .env.local
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, "../.env.local") });

// ─── Inline Schemas (avoid Next.js module boundary issues) ──────────────────
const AdminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false },
    role: { type: String, default: "admin" },
  },
  { timestamps: true }
);

const ProjectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    client: { type: String },
    clientWebsite: { type: String },
    industry: { type: String },
    serviceType: { type: String, required: true },
    techStack: { type: [String], default: [] },
    timeline: { type: String },
    tagline: { type: String },
    description: { type: String, required: true },
    challenge: { type: String },
    solution: { type: String },
    results: { type: String },
    images: {
      cover: { type: String, required: true },
      thumbnail: { type: String },
      gallery: { type: [String], default: [] },
    },
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    seo: {
      metaTitle: { type: String },
      metaDescription: { type: String },
      ogImage: { type: String },
    },
    liveUrl: { type: String },
    caseStudyUrl: { type: String },
    published: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const JobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    department: { type: String },
    type: {
      type: String,
      enum: ["Full-time", "Part-time", "Contract", "Remote", "Internship"],
      required: true,
    },
    experienceLevel: {
      type: String,
      enum: ["Entry", "Mid", "Senior", "Lead", "Executive"],
      default: "Mid",
    },
    location: { type: String, required: true },
    salary: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: "USD" },
      period: { type: String, enum: ["hourly", "monthly", "yearly"], default: "yearly" },
      disclosed: { type: Boolean, default: false },
    },
    deadline: { type: Date },
    startDate: { type: String },
    overview: { type: String, required: true },
    description: { type: String },
    requirements: { type: [String], default: [] },
    responsibilities: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    skills: { type: [String], default: [] },
    applicationQuestions: [
      {
        question: { type: String },
        required: { type: Boolean, default: false },
        type: { type: String, enum: ["text", "textarea", "select"], default: "text" },
        options: { type: [String], default: [] },
      },
    ],
    active: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    seo: {
      metaTitle: { type: String },
      metaDescription: { type: String },
    },
  },
  { timestamps: true }
);

// ─── Models ─────────────────────────────────────────────────────────────────
const Admin = mongoose.models.Admin || mongoose.model("Admin", AdminSchema);
const Project = mongoose.models.Project || mongoose.model("Project", ProjectSchema);
const Job = mongoose.models.Job || mongoose.model("Job", JobSchema);

// ─── Seed Data ───────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    title: "LuxeCart — Premium E-Commerce Platform",
    slug: "luxecart-premium-ecommerce",
    client: "LuxeCart Inc.",
    clientWebsite: "https://luxecart.example.com",
    industry: "Retail / E-Commerce",
    serviceType: "E-Commerce Development",
    techStack: ["Next.js 15", "TypeScript", "Tailwind CSS", "Stripe", "MongoDB", "Cloudinary"],
    timeline: "42 Days",
    tagline: "Zero-to-launch premium shopping experience with 4s load times.",
    description: `<h2>Overview</h2><p>LuxeCart is a full-stack e-commerce platform built for a premium lifestyle brand targeting high-net-worth customers. We delivered a blazing-fast, mobile-first shopping experience with one-click checkout and real-time inventory.</p>`,
    challenge: `<p>The client had an aging Shopify store capped at 120 products. They needed a custom platform that could handle 10,000+ SKUs, integrate with their ERP system, and support multiple currencies and tax zones.</p>`,
    solution: `<p>We built a headless commerce solution on Next.js 15 with server-side rendering for SEO, Stripe for payments, and a bespoke admin panel for product management. A Redis-backed caching layer ensures sub-second page loads even under peak traffic.</p>`,
    results: `<ul><li><strong>+340% conversion rate</strong> vs legacy Shopify store</li><li>Core Web Vitals: LCP 1.2s, CLS 0, INP &lt; 100ms</li><li>$2.4M GMV in first 90 days post-launch</li></ul>`,
    images: {
      cover: "/uploads/placeholder-cover.jpg",
      thumbnail: "/uploads/placeholder-thumb.jpg",
      gallery: [],
    },
    tags: ["E-Commerce", "Next.js", "Stripe", "Performance"],
    featured: true,
    seo: {
      metaTitle: "LuxeCart E-Commerce Case Study | WebWorks Studio",
      metaDescription: "How WebWorks Studio delivered a +340% conversion boost for LuxeCart's premium shopping experience.",
    },
    liveUrl: "https://luxecart.example.com",
    published: true,
  },
  {
    title: "MediConnect — Healthcare Appointment SaaS",
    slug: "mediconnect-healthcare-saas",
    client: "MediConnect Pvt. Ltd.",
    industry: "Healthcare / SaaS",
    serviceType: "Web Application Development",
    techStack: ["React 19", "Node.js", "PostgreSQL", "Socket.io", "Twilio", "AWS S3"],
    timeline: "60 Days",
    tagline: "Real-time appointment booking that cut patient wait times by 65%.",
    description: `<h2>Overview</h2><p>MediConnect is a B2B SaaS platform that connects clinics and hospitals with patients for seamless appointment scheduling, video consultations, and digital prescriptions.</p>`,
    challenge: `<p>Siloed clinic systems meant patients called front desks manually. No-show rates were at 38% with zero automated reminders.</p>`,
    solution: `<p>We built a multi-tenant SaaS with real-time availability calendars (Socket.io), automated SMS/WhatsApp reminders via Twilio, and a video call module. Clinics get a branded subdomain with custom branding controls.</p>`,
    results: `<ul><li>No-show rate dropped from <strong>38% → 9%</strong></li><li>65% reduction in front-desk call volume</li><li>Onboarded 140 clinics in 6 months</li></ul>`,
    images: {
      cover: "/uploads/placeholder-cover.jpg",
      thumbnail: "/uploads/placeholder-thumb.jpg",
      gallery: [],
    },
    tags: ["SaaS", "Healthcare", "Real-time", "Node.js"],
    featured: true,
    seo: {
      metaTitle: "MediConnect SaaS Case Study | WebWorks Studio",
      metaDescription: "WebWorks Studio built a healthcare SaaS that cut no-show rates from 38% to 9%.",
    },
    published: true,
  },
  {
    title: "Archway Studio — Architecture Portfolio",
    slug: "archway-studio-portfolio",
    client: "Archway Studio",
    industry: "Architecture / Design",
    serviceType: "Website Design & Development",
    techStack: ["Next.js", "Framer Motion", "GSAP", "Sanity CMS", "Vercel"],
    timeline: "21 Days",
    tagline: "Award-winning interactive portfolio with cinematic scroll animations.",
    description: `<h2>Overview</h2><p>Archway Studio needed a website that matched the quality of their architectural work — immersive, precise, and memorable. We delivered a GSAP-powered experience that showcases their projects in gallery-quality full-bleed layouts.</p>`,
    challenge: `<p>Existing portfolio was a static PDF sent over email. The client needed a dynamic, updateable site they could manage themselves.</p>`,
    solution: `<p>Built on Next.js with Sanity CMS for content management. Custom GSAP scroll-triggered animations and a parallax project gallery make every visit feel like a private gallery showing.</p>`,
    results: `<ul><li>Featured on Awwwards.com (Honorable Mention)</li><li>Client self-updates content in under 5 minutes</li><li>3 enterprise leads closed within 2 weeks of launch</li></ul>`,
    images: {
      cover: "/uploads/placeholder-cover.jpg",
      thumbnail: "/uploads/placeholder-thumb.jpg",
      gallery: [],
    },
    tags: ["Portfolio", "GSAP", "Animation", "CMS"],
    featured: false,
    seo: {
      metaTitle: "Archway Studio Portfolio | WebWorks Studio",
      metaDescription: "An award-worthy architecture portfolio website with cinematic GSAP scroll animations.",
    },
    published: true,
  },
];

const JOBS = [
  {
    title: "Senior Full-Stack Engineer",
    slug: "senior-full-stack-engineer",
    department: "Engineering",
    type: "Full-time" as const,
    experienceLevel: "Senior" as const,
    location: "Remote (India)",
    salary: {
      min: 1800000,
      max: 2800000,
      currency: "INR",
      period: "yearly" as const,
      disclosed: true,
    },
    deadline: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000), // 45 days from now
    startDate: "Immediately",
    overview:
      "We're looking for a battle-tested full-stack engineer to lead development of our client projects and internal tooling. You'll own the full delivery cycle — from architecture through deployment.",
    description: `<h2>About the Role</h2><p>As a Senior Full-Stack Engineer at WebWorks Studio, you'll be the technical backbone of client projects worth $50K–$500K. You'll work alongside our design and product teams to ship ambitious digital products on aggressive timelines.</p><h2>What You'll Build</h2><p>Custom SaaS platforms, e-commerce systems, data dashboards, and everything in between. We work across verticals — healthcare, fintech, real estate, and consumer apps.</p>`,
    requirements: [
      "5+ years of professional full-stack experience",
      "Deep expertise in React / Next.js (App Router)",
      "Strong Node.js & API design skills (REST + GraphQL)",
      "Proficiency in PostgreSQL and MongoDB",
      "Experience deploying on AWS, GCP, or Vercel",
      "Ability to write clean, well-tested, well-documented code",
      "Strong English communication skills (client-facing)",
    ],
    responsibilities: [
      "Design and implement scalable web architectures for client projects",
      "Lead technical discovery sessions and write project specs",
      "Code review and mentor junior engineers",
      "Own DevOps for your projects (CI/CD, monitoring, deployments)",
      "Collaborate with designers to ship pixel-perfect UIs",
      "Contribute to open-source tooling and internal component libraries",
    ],
    benefits: [
      "Fully remote — work from anywhere in India",
      "₹18–28 LPA compensation (based on experience)",
      "Annual learning budget of ₹1,00,000",
      "Latest MacBook Pro + peripherals on joining",
      "Flexible hours (overlap 3h with IST 10am–6pm)",
      "28 days paid leave per year",
      "Health insurance (self + spouse + 2 children)",
    ],
    skills: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "MongoDB", "AWS", "Docker"],
    applicationQuestions: [
      {
        question: "Share the URL of your most technically challenging project and describe the hardest problem you solved.",
        required: true,
        type: "textarea" as const,
      },
      {
        question: "What's your preferred deployment stack and why?",
        required: true,
        type: "textarea" as const,
      },
    ],
    active: true,
    featured: true,
    seo: {
      metaTitle: "Senior Full-Stack Engineer — WebWorks Studio",
      metaDescription: "Join WebWorks Studio as a Senior Full-Stack Engineer. Remote, 18–28 LPA, work on ambitious client projects.",
    },
  },
  {
    title: "UI/UX Designer",
    slug: "ui-ux-designer",
    department: "Design",
    type: "Full-time" as const,
    experienceLevel: "Mid" as const,
    location: "Remote (India / Global)",
    salary: {
      min: 1200000,
      max: 1800000,
      currency: "INR",
      period: "yearly" as const,
      disclosed: true,
    },
    deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    startDate: "Within 30 days",
    overview:
      "We need a designer who sweats the details — someone who can turn complex requirements into elegant, production-ready interfaces that clients fall in love with.",
    description: `<h2>About the Role</h2><p>You'll design digital products from wireframe to high-fidelity prototype, working closely with engineers to ensure pixel-perfect implementation. Our design bar is world-class — you'll be expected to match it.</p>`,
    requirements: [
      "3+ years of product / UI design experience",
      "Expert-level Figma skills (components, auto-layout, variables)",
      "Strong understanding of web design constraints and CSS",
      "Portfolio demonstrating both UX process and visual craft",
      "Experience with design systems and component libraries",
      "Ability to communicate design decisions clearly to clients",
    ],
    responsibilities: [
      "Own the design process from discovery → delivery for 2–3 concurrent projects",
      "Create wireframes, user flows, and high-fidelity Figma files",
      "Build and maintain client-specific design systems in Figma",
      "Conduct design reviews with engineers and flag implementation drift",
      "Participate in client presentations and gather feedback",
      "Contribute to WebWorks Studio's internal design system",
    ],
    benefits: [
      "Fully remote with flexible hours",
      "₹12–18 LPA compensation",
      "Annual tool budget (Figma, Framer, fonts, etc.) ₹60,000",
      "Work on products seen by millions of users",
      "Regular design critiques with an experienced team",
      "28 days PTO + 10 public holidays",
    ],
    skills: ["Figma", "UI Design", "UX Research", "Design Systems", "Prototyping"],
    applicationQuestions: [
      {
        question: "Share your Figma portfolio URL or Behance/Dribbble profile.",
        required: true,
        type: "text" as const,
      },
      {
        question: "Describe your design process for a complex dashboard project. Walk us through a real example.",
        required: true,
        type: "textarea" as const,
      },
    ],
    active: true,
    featured: false,
    seo: {
      metaTitle: "UI/UX Designer — WebWorks Studio",
      metaDescription: "Join WebWorks Studio as a UI/UX Designer. Remote, ₹12–18 LPA. Design ambitious digital products.",
    },
  },
  {
    title: "Digital Marketing Strategist",
    slug: "digital-marketing-strategist",
    department: "Marketing",
    type: "Contract" as const,
    experienceLevel: "Senior" as const,
    location: "Remote",
    salary: {
      disclosed: false,
      currency: "USD",
      period: "monthly" as const,
    },
    deadline: new Date(Date.now() + 20 * 24 * 60 * 60 * 1000),
    startDate: "ASAP",
    overview:
      "We're growing fast and need a sharp digital marketing strategist to own our content, SEO, and paid acquisition channels. You'll help us become the go-to agency for premium digital products.",
    description: `<h2>About the Role</h2><p>This is a contract-to-hire role with real impact. You'll define WebWorks Studio's marketing playbook from scratch — identifying ideal channels, building content engines, and driving qualified inbound leads for our sales team.</p>`,
    requirements: [
      "4+ years in B2B digital marketing for a services or SaaS company",
      "Proven track record growing organic search traffic (SEO)",
      "Experience with paid channels: Google Ads, LinkedIn, Meta",
      "Data-driven mindset with proficiency in GA4, Search Console, and Hotjar",
      "Strong copywriting and content strategy skills",
      "Agency or freelance background preferred",
    ],
    responsibilities: [
      "Develop and execute multi-channel marketing strategy (SEO, content, paid, social)",
      "Own the content calendar and manage freelance writers",
      "Set up tracking and attribution across all channels",
      "Write case study copy for portfolio projects",
      "Run A/B tests on landing pages and ad creatives",
      "Report weekly on pipeline contributions from marketing",
    ],
    benefits: [
      "Competitive contract rate (discussed at offer stage)",
      "Potential to convert to full-time at 6 months",
      "Full creative and strategic autonomy",
      "Performance bonus on qualified leads generated",
    ],
    skills: ["SEO", "Content Marketing", "Google Ads", "Analytics", "Copywriting", "LinkedIn Ads"],
    applicationQuestions: [
      {
        question: "What's the most impactful B2B marketing campaign you've run? Share metrics.",
        required: true,
        type: "textarea" as const,
      },
      {
        question: "What's your rate expectation for this contract role?",
        required: true,
        type: "text" as const,
      },
    ],
    active: true,
    featured: false,
  },
];

// ─── Main Seed Function ───────────────────────────────────────────────────────
async function seed() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("❌  MONGODB_URI is not defined in .env.local");
  }

  console.log("\n🚀  Connecting to MongoDB Atlas...");
  await mongoose.connect(uri, { bufferCommands: false });
  console.log("✅  Connected.\n");

  // ── Admin ──
  console.log("👤  Seeding admin account...");
  const email = process.env.ADMIN_EMAIL || "admin@webworks.com";
  const password = process.env.ADMIN_PASSWORD || "admin123";

  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`   ⚠️  Admin already exists: ${email} (skipped)`);
  } else {
    const hashed = await bcrypt.hash(password, 12);
    await Admin.create({ email, password: hashed, role: "admin" });
    console.log(`   ✅  Admin created: ${email}`);
  }

  // ── Projects ──
  console.log("\n🗂️   Seeding portfolio projects...");
  for (const project of PROJECTS) {
    const exists = await Project.findOne({ slug: project.slug });
    if (exists) {
      console.log(`   ⚠️  Project "${project.title}" already exists (skipped)`);
    } else {
      await Project.create(project);
      console.log(`   ✅  Project created: "${project.title}"`);
    }
  }

  // ── Jobs ──
  console.log("\n💼  Seeding job postings...");
  for (const job of JOBS) {
    const exists = await Job.findOne({ slug: job.slug });
    if (exists) {
      console.log(`   ⚠️  Job "${job.title}" already exists (skipped)`);
    } else {
      await Job.create(job);
      console.log(`   ✅  Job created: "${job.title}"`);
    }
  }

  console.log("\n🎉  Seed complete!\n");
  console.log("─────────────────────────────────────────────────────────");
  console.log(`   Dashboard URL:  http://localhost:3000/admin`);
  console.log(`   Login Email:    ${email}`);
  console.log(`   Login Password: ${password}`);
  console.log("─────────────────────────────────────────────────────────\n");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("\n❌  Seed failed:", err);
  process.exit(1);
});
