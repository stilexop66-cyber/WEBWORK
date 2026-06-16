# Webworks Studio — Full-Stack Agency Website

> A production-ready, full-stack digital agency website built with **Next.js 16**, **MongoDB Atlas**, **NextAuth.js**, **Cloudinary**, **Gemini AI**, and **Nodemailer**.
> The owner manages every aspect of the site — portfolio projects, job postings, candidate applications, and contact messages — from a private admin dashboard without touching any code.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Full Project Structure](#3-full-project-structure)
4. [Environment Variables](#4-environment-variables)
5. [Getting Started](#5-getting-started)
6. [Database & Schemas](#6-database--schemas)
7. [Public Website Pages](#7-public-website-pages)
8. [Admin Dashboard](#8-admin-dashboard)
9. [Server Actions (Backend Logic)](#9-server-actions-backend-logic)
10. [API Routes](#10-api-routes)
11. [Authentication System](#11-authentication-system)
12. [File Upload System (Cloudinary)](#12-file-upload-system-cloudinary)
13. [AI Content Generation (Gemini)](#13-ai-content-generation-gemini)
14. [Email System (Nodemailer)](#14-email-system-nodemailer)
15. [Caching & Performance Architecture](#15-caching--performance-architecture)
16. [Rate Limiting](#16-rate-limiting)
17. [How Data Flows End-to-End](#17-how-data-flows-end-to-end)
18. [Seeding the Database](#18-seeding-the-database)
19. [Key Design Decisions & Why](#19-key-design-decisions--why)
20. [Performance Optimisations Applied](#20-performance-optimisations-applied)
21. [Common Issues & Fixes](#21-common-issues--fixes)
22. [Scripts Reference](#22-scripts-reference)
23. [SEO & AI Discoverability](#23-seo--ai-discoverability)

---

## 1. Project Overview

Webworks Studio has **two completely separate experiences** served from one Next.js codebase:

### Public Website (for visitors)
| Page | URL | Purpose |
|---|---|---|
| Homepage | `/` | Hero, services, featured projects, CTA |
| Portfolio | `/portfolio` | All published case studies |
| Project Detail | `/portfolio/[slug]` | Full project case study |
| Careers | `/career` | All active job openings |
| Job Detail | `/career/[slug]` | Full job description |
| Apply | `/career/[slug]/apply` | Job application form |
| About | `/about` | Agency story & team |
| Services | `/services` | Service offerings |
| Contact | `/contact` | Contact form |

### Admin Dashboard (for the owner)
| Page | URL | Purpose |
|---|---|---|
| Dashboard | `/admin/dashboard` | Overview stats (projects, jobs, pending candidates) |
| All Projects | `/admin/projects` | List, publish, feature, delete projects |
| New Project | `/admin/projects/new` | Create project with AI-assist |
| Edit Project | `/admin/projects/[id]/edit` | Edit existing project |
| All Jobs | `/admin/jobs` | List, open/close, feature, delete jobs |
| New Job | `/admin/jobs/new` | Create job with AI-assist |
| Edit Job | `/admin/jobs/[id]/edit` | Edit existing job |
| All Candidates | `/admin/candidates` | Pipeline view of all applicants |
| Candidate Profile | `/admin/candidates/[id]` | Full applicant detail + status management |
| Login | `/login` | Admin authentication |

---

## 2. Tech Stack

| Layer | Technology | Version | Purpose |
|---|---|---|---|
| **Framework** | Next.js (App Router) | 16.2.6 | Server components, server actions, routing, caching |
| **Language** | TypeScript | ^5 | Full-stack type safety |
| **Database** | MongoDB Atlas | Cloud | Flexible document storage |
| **ODM** | Mongoose | ^9.6.3 | Schema validation, models, indexes |
| **Auth** | NextAuth.js | ^4.24.14 | JWT-based admin authentication |
| **Password Hashing** | bcryptjs | ^3.0.3 | Secure password & OTP hashing |
| **Styling** | Tailwind CSS | ^4 | Utility-first CSS |
| **UI Components** | Radix UI + shadcn | ^1.4.3 / ^4.8.3 | Accessible UI primitives |
| **Icons** | Lucide React | ^1.17.0 | Consistent SVG icons |
| **File Storage** | Cloudinary | ^2.10.0 | Cloud image & document storage |
| **AI** | Google Gemini 2.5 Flash | ^0.24.1 | Auto-generate job & project content |
| **Email** | Nodemailer | ^7.0.13 | SMTP email delivery |
| **Email Templates** | React Email | ^6.5.0 | React-based transactional HTML emails |
| **Web Scraping** | Cheerio | ^1.2.0 | Scrape live site for AI project context |
| **Animations** | tw-animate-css | ^1.4.0 | CSS animation utilities |
| **Seed Runner** | tsx + dotenv | ^4.22.4 / ^16.6.1 | Run TypeScript seed scripts |

---

## 3. Full Project Structure

```
WEBWORKS STUDIO/
│
├── app/                                    # Next.js App Router
│   │
│   ├── (marketing)/                        # Route group — public website (no URL prefix)
│   │   ├── layout.tsx                      # Marketing layout (Navbar + Footer)
│   │   ├── page.tsx                        # Homepage
│   │   ├── about/
│   │   │   └── page.tsx                    # About page
│   │   ├── services/
│   │   │   └── page.tsx                    # Services page
│   │   ├── contact/
│   │   │   └── page.tsx                    # Contact page (contact form)
│   │   ├── portfolio/
│   │   │   ├── page.tsx                    # Portfolio listing (all published projects)
│   │   │   └── [slug]/
│   │   │       └── page.tsx                # Project case study detail page
│   │   └── career/
│   │       ├── page.tsx                    # Careers listing (all active jobs)
│   │       └── [slug]/
│   │           ├── page.tsx                # Job description detail page
│   │           └── apply/
│   │               └── page.tsx            # Job application form page
│   │
│   ├── (admin)/                            # Route group — admin dashboard (/admin/*)
│   │   ├── layout.tsx                      # Admin layout (auth guard + sidebar + header)
│   │   ├── admin/
│   │   │   └── candidates/
│   │   │       ├── page.tsx                # All candidates table
│   │   │       └── [id]/
│   │   │           └── page.tsx            # Full candidate profile + pipeline controls
│   │   ├── dashboard/
│   │   │   └── page.tsx                    # Dashboard stats overview
│   │   ├── jobs/
│   │   │   ├── page.tsx                    # All jobs table
│   │   │   ├── new/
│   │   │   │   └── page.tsx                # New job form (with AI assist)
│   │   │   └── [id]/
│   │   │       └── edit/
│   │   │           └── page.tsx            # Edit job form
│   │   └── projects/
│   │       ├── page.tsx                    # All projects table
│   │       ├── new/
│   │       │   └── page.tsx                # New project form (with AI assist)
│   │       └── [id]/
│   │           └── edit/
│   │               └── page.tsx            # Edit project form
│   │
│   ├── (auth)/                             # Route group — authentication
│   │   └── login/
│   │       └── page.tsx                    # Admin login page
│   │
│   ├── api/
│   │   ├── auth/
│   │   │   └── [...nextauth]/
│   │   │       └── route.ts                # NextAuth.js handler (session, JWT, sign-out)
│   │   └── upload/
│   │       └── route.ts                    # POST: file upload to Cloudinary
│   │
│   ├── layout.tsx                          # Root layout (fonts, metadata, global CSS)
│   ├── globals.css                         # Global CSS + Tailwind base
│   ├── not-found.tsx                       # Custom 404 page
│   └── global-error.tsx                    # Custom 500 error boundary
│
├── components/
│   ├── admin/                              # Admin dashboard UI components
│   │   ├── admin-header.tsx                # Top bar: admin name, avatar, logout
│   │   ├── admin-notes-form.tsx            # Textarea + save for private candidate notes
│   │   ├── candidate-status-select.tsx     # 8-stage pipeline dropdown + auto-save
│   │   ├── dashboard-sidebar.tsx           # Black sidebar with navigation links
│   │   ├── data-table.tsx                  # Reusable searchable/filterable table
│   │   ├── delete-candidate-button.tsx     # Confirm + delete candidate application
│   │   ├── delete-job-button.tsx           # Confirm + delete job posting
│   │   ├── delete-project-button.tsx       # Confirm + delete portfolio project
│   │   ├── job-edit-form.tsx               # Full job creation/edit form (with AI)
│   │   └── project-form.tsx                # Full project creation/edit form (with AI)
│   │
│   ├── marketing/                          # Public website components
│   │   ├── home/
│   │   │   ├── hero-section.tsx            # Homepage hero (video bg, headline, stats)
│   │   │   ├── client-logos.tsx            # Scrolling client logo strip
│   │   │   ├── video-showcase.tsx          # Tilted video reel section
│   │   │   ├── projects-showcase.tsx       # Static featured projects grid (homepage)
│   │   │   ├── services-overview.tsx       # 4-block services summary grid
│   │   │   └── about-showcase.tsx          # Agency about preview section
│   │   ├── about/                          # About page sections
│   │   ├── services/                       # Services page sections
│   │   ├── contact/                        # Contact form component
│   │   ├── shared/
│   │   │   ├── navbar.tsx                  # Site-wide navigation bar
│   │   │   ├── footer.tsx                  # Site-wide footer
│   │   │   └── cta-section.tsx             # Marquee CTA banner
│   │   ├── portfolio/
│   │   │   ├── portfolio-grid.tsx          # DB-driven published projects grid
│   │   │   ├── portfolio-hero.tsx          # Portfolio page hero section
│   │   │   ├── project-hero.tsx            # Project detail hero (by slug from DB)
│   │   │   └── project-details.tsx         # Full case study body (by slug from DB)
│   │   └── careers/
│   │       ├── careers-hero.tsx            # Careers page hero
│   │       ├── careers-positions.tsx       # DB-driven active jobs list
│   │       ├── job-details.tsx             # Full job description (by slug from DB)
│   │       └── job-application-form.tsx    # Apply form with file upload + custom Q&A
│   │
│   ├── shared/                             # Shared utility components
│   └── ui/                                 # shadcn/Radix base UI primitives
│
├── actions/                                # Next.js Server Actions (all backend logic)
│   ├── project-actions.ts                  # CRUD + cache for portfolio projects
│   ├── job-actions.ts                      # CRUD + cache for job postings
│   ├── candidate-actions.ts                # CRUD + rate limit for job applications
│   ├── message-actions.ts                  # Contact form submit + admin message CRUD
│   ├── ai-actions.ts                       # Gemini AI: generate job & project content
│   └── admin-auth.ts                       # Admin OTP send + utility auth helpers
│
├── models/                                 # Mongoose schemas (MongoDB collections)
│   ├── Admin.ts                            # Admin account (email, hashed password, OTP)
│   ├── Project.ts                          # Portfolio case study document
│   ├── Job.ts                              # Job posting document
│   ├── Candidate.ts                        # Job application document
│   └── Message.ts                          # Contact form submission document
│
├── lib/
│   ├── db.ts                               # MongoDB connection pool + eager warmup
│   ├── auth.ts                             # NextAuth config (CredentialsProvider + OTP)
│   └── utils.ts                            # Shared utility helpers (cn, etc.)
│
├── emails/                                 # React Email transactional templates
│   ├── webworks-application-candidate.tsx  # Confirmation email sent to job applicant
│   └── webworks-contact.tsx                # Notification email for contact form
│
├── scripts/
│   └── seed.ts                             # DB seeder: admin + sample projects + jobs
│
├── public/
│   ├── hero-images/                        # Static hero images (about, portfolio, home)
│   ├── home-IMG/                           # Homepage static images (projects, about)
│   │   └── projects/                       # Project images used in homepage grid
│   ├── about-IMG/                          # About page images
│   ├── clients/                            # Client logo images
│   ├── videos/
│   │   └── Hero BG.mp4                     # Background video (hero + video showcase)
│   └── uploads/                            # Cloudinary-uploaded files (auto-populated)
│
├── react-email-starter/                    # React Email preview dev server
├── .env.local                              # Secret environment variables (never commit)
├── .env                                    # Non-secret env defaults
├── .gitignore                              # Excludes .env.local, node_modules, .next
├── next.config.ts                          # Next.js config (security headers)
├── tailwind.config.ts                      # Custom fonts, tokens, animations
├── components.json                         # shadcn component registry config
├── tsconfig.json                           # TypeScript compiler config
├── eslint.config.mjs                       # ESLint rules
└── package.json                            # All dependencies and npm scripts
```

---

## 4. Environment Variables

Create `.env.local` in the project root. **Never commit this file to Git.**

```env
# ── 1. MongoDB Atlas ──────────────────────────────────────────────────────────
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority

# ── 2. NextAuth.js ────────────────────────────────────────────────────────────
# Generate secret: openssl rand -base64 32
NEXTAUTH_SECRET=your-random-secret-here
NEXTAUTH_URL=http://localhost:3000

# ── 3. Seed Script Admin Credentials ─────────────────────────────────────────
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD=YourSecurePassword123

# ── 4. Cloudinary (File Uploads) ─────────────────────────────────────────────
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# ── 5. Google Gemini AI (AI Content Generation) ───────────────────────────────
# Get key at: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your-gemini-api-key

# ── 6. SMTP Email (Gmail recommended) ────────────────────────────────────────
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your@gmail.com
SMTP_PASS=your-gmail-app-password
SMTP_TO_EMAIL=your@gmail.com
```

| Variable | Required | Used By |
|---|---|---|
| `MONGODB_URI` | ✅ | DB connection — everything |
| `NEXTAUTH_SECRET` | ✅ | JWT signing — auth |
| `NEXTAUTH_URL` | ✅ | Redirect URLs — auth |
| `ADMIN_EMAIL` | ✅ | Seed script + super-admin bypass |
| `ADMIN_PASSWORD` | ✅ | Seed script + super-admin bypass |
| `CLOUDINARY_CLOUD_NAME` | ✅ | File upload API |
| `CLOUDINARY_API_KEY` | ✅ | File upload API |
| `CLOUDINARY_API_SECRET` | ✅ | File upload API |
| `GEMINI_API_KEY` | ⚠️ Optional | AI content generation |
| `SMTP_HOST` | ⚠️ Optional | Email sending |
| `SMTP_PORT` | ⚠️ Optional | Email sending |
| `SMTP_SECURE` | ⚠️ Optional | Email sending |
| `SMTP_USER` | ⚠️ Optional | Email sending (from address) |
| `SMTP_PASS` | ⚠️ Optional | Email sending (Gmail app password) |
| `SMTP_TO_EMAIL` | ⚠️ Optional | Where contact form emails are sent |

> **Gmail App Password:** Go to Google Account → Security → 2-Step Verification → App Passwords → Generate.

---

## 5. Getting Started

### Step 1 — Install Dependencies
```bash
npm install
```

### Step 2 — Configure Environment Variables
Copy the template from Section 4 into a new `.env.local` file at the project root and fill in your values.

### Step 3 — Seed the Database
Creates the admin account, 3 sample projects, and 3 sample jobs:
```bash
npm run seed
```

### Step 4 — Start the Dev Server
```bash
npm run dev
```
Open `http://localhost:3000`.

### Step 5 — Access the Admin Dashboard
Go to `http://localhost:3000/login`.  
Use the `ADMIN_EMAIL` and `ADMIN_PASSWORD` from your `.env.local`.

> **OTP Note:** The login flow sends an OTP to the admin's email. Make sure SMTP is configured or the OTP will not be delivered.

---

## 6. Database & Schemas

There are **5 MongoDB collections**:

---

### 6.1 Admin (`admins`)
The single admin account. Created by the seed script.

| Field | Type | Notes |
|---|---|---|
| `email` | String | Unique, lowercase |
| `password` | String | bcrypt-hashed (12 rounds), never plain text |
| `otp` | String | bcrypt-hashed OTP for 2FA login (cleared after use) |
| `otpExpiry` | Date | OTP valid for 10 minutes |
| `role` | String | Always `"admin"` |
| `createdAt` | Date | Auto (Mongoose timestamps) |

**Indexes:** `email` (unique)

---

### 6.2 Project (`projects`)
Portfolio case studies managed from the admin dashboard.

| Field | Type | Notes |
|---|---|---|
| `title` | String | Required, max 120 chars |
| `slug` | String | Unique, URL-safe (e.g. `luxecart-ecommerce`) |
| `client` | String | Client company name |
| `clientWebsite` | String | Client's website URL |
| `industry` | String | e.g. `"E-Commerce / Retail"` |
| `serviceType` | String | Required (e.g. `"Website Development"`) |
| `techStack` | [String] | Array of tech tags |
| `timeline` | String | Required (e.g. `"42 Days"`) |
| `tagline` | String | One-line summary for cards (max 200 chars) |
| `description` | String | Rich HTML — full project overview |
| `challenge` | String | Rich HTML — problem statement |
| `solution` | String | Rich HTML — what was built |
| `results` | String | Rich HTML — measurable outcomes |
| `images.cover` | String | Required — Cloudinary cover image URL |
| `images.thumbnail` | String | Card thumbnail (falls back to cover) |
| `images.gallery` | [String] | Array of Cloudinary gallery image URLs |
| `tags` | [String] | Free-form topic tags |
| `featured` | Boolean | Show on homepage highlight section |
| `published` | Boolean | Show on public portfolio page |
| `liveUrl` | String | Live website URL |
| `caseStudyUrl` | String | External case study link |
| `seo.metaTitle` | String | Custom `<title>` tag |
| `seo.metaDescription` | String | Custom meta description |
| `createdAt` / `updatedAt` | Date | Auto |

**Indexes:**
- `{ slug }` — unique (built-in)
- `{ published: 1, featured: -1, createdAt: -1 }` — public portfolio query + sort
- `{ featured: 1, published: 1, createdAt: -1 }` — homepage featured section
- `{ tags: 1 }` — tag-based filtering

---

### 6.3 Job (`jobs`)
Career openings shown on the public careers page.

| Field | Type | Notes |
|---|---|---|
| `title` | String | Required, max 120 chars |
| `slug` | String | Unique, URL-safe |
| `department` | String | e.g. `"Engineering"` |
| `type` | Enum | `Full-time / Part-time / Contract / Remote / Internship` |
| `experienceLevel` | Enum | `Entry / Mid / Senior / Lead / Executive` |
| `location` | String | Required (e.g. `"Remote (India)"`) |
| `salary.min` | Number | Minimum salary |
| `salary.max` | Number | Maximum salary |
| `salary.currency` | String | e.g. `"INR"` or `"USD"` |
| `salary.period` | Enum | `hourly / monthly / yearly` |
| `salary.disclosed` | Boolean | `false` → show "Competitive" publicly |
| `deadline` | Date | Application closing date |
| `startDate` | String | e.g. `"Immediately"` |
| `overview` | String | Required — short intro (shown on cards) |
| `description` | String | Rich HTML — detailed role description |
| `requirements` | [String] | Bullet-point requirements |
| `responsibilities` | [String] | Bullet-point responsibilities |
| `benefits` | [String] | Bullet-point perks |
| `skills` | [String] | Required skill tags |
| `applicationQuestions` | [Object] | Custom screening Q&A per job |
| `applicationQuestions[].question` | String | Question text |
| `applicationQuestions[].required` | Boolean | Whether answer is mandatory |
| `applicationQuestions[].type` | Enum | `text / textarea / select` |
| `applicationQuestions[].options` | [String] | Options list (for `select` type) |
| `active` | Boolean | `true` = visible on public careers page |
| `featured` | Boolean | Pinned to top of job listing |
| `seo.metaTitle` | String | Custom `<title>` tag |
| `seo.metaDescription` | String | Custom meta description |
| `createdAt` / `updatedAt` | Date | Auto |

**Indexes:**
- `{ slug }` — unique (built-in)
- `{ active: 1, featured: -1, createdAt: -1 }` — public job board query + sort
- `{ featured: -1, createdAt: -1 }` — admin list + general sort
- `{ type: 1, experienceLevel: 1 }` — type/level filtering
- `{ skills: 1 }` — skill-based filtering

---

### 6.4 Candidate (`candidates`)
Every job application submitted through the public form.

| Field | Type | Notes |
|---|---|---|
| `jobId` | ObjectId | Reference to the Job document |
| `jobSnapshot.title` | String | Job title at time of apply (survives job deletion) |
| `jobSnapshot.slug` | String | Job slug at time of apply |
| `jobSnapshot.type` | String | Job type at time of apply |
| `jobSnapshot.location` | String | Job location at time of apply |
| `name` | String | Required, max 100 chars |
| `email` | String | Required, lowercase |
| `phone` | String | Required |
| `photoUrl` | String | Cloudinary profile photo URL |
| `resumeUrl` | String | Required — Cloudinary PDF/DOCX URL |
| `portfolioUrl` | String | Personal website |
| `linkedinUrl` | String | LinkedIn profile |
| `githubUrl` | String | GitHub profile |
| `coverLetter` | String | Free-form statement |
| `expectedSalary` | String | e.g. `"₹8-12 LPA"` |
| `noticePeriod` | String | e.g. `"30 days"` |
| `yearsOfExperience` | Number | min 0 |
| `answers` | [Object] | `[{ question, answer }]` from job screening |
| `status` | Enum | `Pending / Reviewing / Shortlisted / Interviewed / Offered / Accepted / Rejected / Withdrawn` |
| `source` | String | `"Direct"`, `"LinkedIn"`, `"Referral"`, etc. |
| `adminNotes` | String | Internal notes (never visible to candidate) |
| `reviewedBy` | String | Admin email who last changed status |
| `reviewedAt` | Date | When status last changed |
| `ipAddress` | String | Used for rate limit tracking |
| `submittedAt` | Date | When the form was submitted |
| `createdAt` / `updatedAt` | Date | Auto |

**Indexes:**
- `{ jobId: 1, status: 1 }` — pipeline filter by job
- `{ email: 1, jobId: 1 }` — duplicate detection
- `{ status: 1 }` — global status filter
- `{ submittedAt: -1 }` — default sort (newest first)
- `{ createdAt: -1 }` — admin list sort

---

### 6.5 Message (`messages`)
Contact form submissions from the public contact page.

| Field | Type | Notes |
|---|---|---|
| `firstName` | String | Required, max 100 chars |
| `lastName` | String | Required, max 100 chars |
| `email` | String | Required, lowercase |
| `phone` | String | Optional |
| `service` | String | Service they're interested in |
| `message` | String | Required, 10–5000 chars |
| `createdAt` / `updatedAt` | Date | Auto |

---

## 7. Public Website Pages

### 7.1 Homepage — `/`
**Components:** `HeroSection`, `ClientLogos`, `VideoShowcase`, `ProjectsSection`, `ServicesOverview`, `AboutShowcase`, `MarqueeCTA`

- `HeroSection` — full-screen video background, headline, stats badges, CTA buttons
- `VideoShowcase` — tilted video card with angled white banners (uses `/videos/Hero%20BG.mp4`)
- `ProjectsSection` — **static** grid of 4 hardcoded showcase projects with images from `/public/home-IMG/projects/`
- No DB queries on homepage (static content, fastest possible load)

---

### 7.2 Portfolio Listing — `/portfolio`
**Component:** `PortfolioGrid` (async Server Component)

- Calls `getProjects({ publishedOnly: true })` — cached, ~0ms on repeat visits
- Displays project cards: cover image, service type, title, tagline, "View Project" button
- Empty state: `"No projects published yet. Check back soon."`
- Fallback image: `/hero-images/portfolio-hero.png` (if project has no cover)

---

### 7.3 Project Detail — `/portfolio/[slug]`
**Components:** `ProjectHero` + `ProjectDetails`

```typescript
const { slug } = await params; // Next.js 15 — params must be awaited
```

- `ProjectHero` — blurred cover image background, project title badge overlay, "View Website" button
- `ProjectDetails` — challenge → solution → results sections, gallery, tech stack tags, live URL
- Cached by slug via `unstable_cache` with tag `"projects"`

---

### 7.4 Careers Listing — `/career`
**Component:** `CareersPositions` (async Server Component)

- Calls `getJobs({ activeOnly: true })` — cached, ~0ms on repeat visits
- Displays job cards: title, type, location, deadline, salary, overview, "View Role" button
- Featured jobs automatically bubble to the top

---

### 7.5 Job Detail — `/career/[slug]`
**Component:** `JobDetails`

```typescript
const { slug } = await params; // Next.js 15 — params must be awaited
```

- Full rich-text job description, requirements, responsibilities, benefits
- Sticky sidebar: all meta (type, level, salary, location, deadline), "Apply Now" button
- Cached by slug via `unstable_cache` with tag `"jobs"`

---

### 7.6 Apply Page — `/career/[slug]/apply`
**Component:** `JobApplicationForm` (Client Component)

- Fetches job by slug to load custom screening questions dynamically
- Form fields: name, email, phone, photo (optional), resume (required), portfolio, LinkedIn, GitHub, cover letter, expected salary, notice period, years of experience, source
- Custom Q&A section (rendered from `job.applicationQuestions[]`)
- File uploads go to Cloudinary via `POST /api/upload` with header `x-upload-source: apply`
- Submit calls `submitApplication()` server action

---

### 7.7 Contact Page — `/contact`
**Component:** `ContactForm` (Client Component)

- Fields: first name, last name, email, phone, service interested in, message
- Submit calls `submitContactForm()` server action
- On success: message saved to MongoDB + SMTP email sent to `SMTP_TO_EMAIL`

---

## 8. Admin Dashboard

**Access:** `http://localhost:3000/login`  
All admin routes are protected — unauthenticated users are redirected to `/login`.

---

### 8.1 Login Flow
1. Enter email + password
2. If credentials valid → OTP sent to admin's email via SMTP
3. Enter OTP on the same form
4. JWT session created → admin is redirected to `/admin/dashboard`

---

### 8.2 Dashboard — `/admin/dashboard`
Calls `getDashboardStats()` — single parallel DB round-trip:
- **Total Projects** count
- **Total Active Jobs** count
- **Pending Candidates** count (status = `"Pending"`)
- **5 Most Recent Candidates** (lightweight, only 5 selected fields)

---

### 8.3 Projects Management

#### All Projects — `/admin/projects`
Table columns: Title, Slug, Service Type, Featured, Published, Actions (Edit / Delete)

#### New/Edit Project — `/admin/projects/new` & `/admin/projects/[id]/edit`
The `project-form.tsx` component includes:

**Basic Info:** Title, Slug (auto-generated from title), Client, Client Website, Industry, Service Type, Tech Stack (tag chip input), Timeline, Tagline, Live URL, Case Study URL

**Rich Text Fields:** Description, Challenge, Solution, Results

**Media Uploads:** Cover Image, Thumbnail, Gallery (multiple images) — all via Cloudinary

**SEO:** Meta Title, Meta Description

**Toggles:** Published (public visibility), Featured (homepage highlight)

**🤖 AI Assist Button:** Enter title + basic info → Gemini generates tagline, description, challenge, solution, results, refined tech stack, and SEO fields. Also scrapes the live URL if provided for deeper context.

---

### 8.4 Jobs Management

#### All Jobs — `/admin/jobs`
Table columns: Title, Department, Type, Location, Active/Closed badge, Featured badge, Deadline, Actions

#### New/Edit Job — `/admin/jobs/new` & `/admin/jobs/[id]/edit`
The `job-edit-form.tsx` component includes:

**Classification:** Title, Slug, Department, Job Type, Experience Level, Location, Start Date, Deadline

**Salary:** Min, Max, Currency, Period (hourly/monthly/yearly), Disclosed toggle

**Bullet Editors:** Requirements, Responsibilities, Benefits (add/remove per bullet point)

**Tag Input:** Skills

**Rich Text:** Overview (short), Description (full HTML)

**Custom Questions:** Add custom screening questions with type (text/textarea/select) and required toggle

**Toggles:** Active (open/close posting instantly), Featured (pin to top)

**🤖 AI Assist Button:** Enter title + classification → Gemini generates overview, description, requirements, responsibilities, benefits, and skills.

---

### 8.5 Candidate Pipeline — `/admin/candidates`
Table columns: Name, Email, Job Applied For, Status Badge, Submitted Date, View Button

All applicants sorted by most recent (`submittedAt: -1`).

#### Candidate Profile — `/admin/candidates/[id]`
The most detailed admin page. Shows:

| Section | Content |
|---|---|
| **Header** | Name, photo (if uploaded), job applied for |
| **Contact** | Email (mailto link), phone (tel link) |
| **Professional** | Resume (open in tab), portfolio, LinkedIn, GitHub |
| **Application** | Years of experience, expected salary, notice period, source, submitted date |
| **Screening Answers** | Every custom question with the candidate's answer |
| **Cover Letter** | Full text if provided |
| **Status Pipeline** | Dropdown: `Pending → Reviewing → Shortlisted → Interviewed → Offered → Accepted → Rejected → Withdrawn` |
| **Admin Notes** | Private textarea — save private notes (never shown to candidate) |
| **Danger Zone** | Permanently delete with confirmation |

Status changes are saved to DB immediately and record `reviewedBy` (admin email) and `reviewedAt` (timestamp).

---

## 9. Server Actions (Backend Logic)

All database operations run as **Next.js Server Actions** — no separate API server needed.

### `actions/project-actions.ts`

| Function | Auth | Cached | Description |
|---|---|---|---|
| `getProjects(filters?)` | ❌ | ✅ `unstable_cache` | All projects. Pass `{ publishedOnly: true }` for public pages |
| `getProjectBySlug(slug)` | ❌ | ✅ `unstable_cache` | Full project doc by slug (public detail page) |
| `getProjectById(id)` | ❌ | ❌ fresh | Full project doc by ID (admin edit — always fresh) |
| `createProject(data)` | ✅ | — | Create + bust `"projects"` cache |
| `updateProject(id, data)` | ✅ | — | Update + bust `"projects"` cache |
| `toggleProjectPublished(id, bool)` | ✅ | — | Publish/unpublish + bust cache |
| `toggleProjectFeatured(id, bool)` | ✅ | — | Feature/unfeature + bust cache |
| `deleteProject(id)` | ✅ | — | Delete + bust cache |

### `actions/job-actions.ts`

| Function | Auth | Cached | Description |
|---|---|---|---|
| `getJobs(filters?)` | ❌ | ✅ `unstable_cache` | All jobs. Pass `{ activeOnly: true }` for public page |
| `getJobBySlug(slug)` | ❌ | ✅ `unstable_cache` | Full job doc by slug (public detail page) |
| `getJobById(id)` | ❌ | ❌ fresh | Full job doc by ID (admin edit — always fresh) |
| `createJob(data)` | ✅ | — | Create + bust `"jobs"` cache |
| `updateJob(id, data)` | ✅ | — | Update + bust `"jobs"` cache |
| `toggleJobActive(id, bool)` | ✅ | — | Open/close posting + bust cache |
| `toggleJobFeatured(id, bool)` | ✅ | — | Feature/unfeature + bust cache |
| `deleteJob(id)` | ✅ | — | Delete + bust cache |

### `actions/candidate-actions.ts`

| Function | Auth | Description |
|---|---|---|
| `getDashboardStats()` | ✅ | Parallel count queries for dashboard overview |
| `submitApplication(data)` | ❌ | Public apply — validates, rate-limits, deduplicates, saves, sends confirmation email |
| `getCandidates(filters?)` | ✅ | All candidates; filter by `jobId` or `status` |
| `getCandidateById(id)` | ✅ | Full candidate profile with populated job |
| `updateCandidateStatus(id, status)` | ✅ | Move through pipeline; records reviewer + timestamp |
| `updateCandidateNotes(id, notes)` | ✅ | Save private admin notes |
| `deleteCandidate(id)` | ✅ | Permanently delete application |

### `actions/message-actions.ts`

| Function | Auth | Description |
|---|---|---|
| `submitContactForm(payload)` | ❌ | Rate-limited, validates, saves to DB, sends SMTP email |
| `getMessages()` | ✅ | All contact messages sorted newest first |
| `deleteMessage(id)` | ✅ | Permanently delete a message |

### `actions/ai-actions.ts`

| Function | Auth | Description |
|---|---|---|
| `generateJobDetails(info)` | ✅ | Gemini 2.5 Flash → generates overview, description, requirements, responsibilities, benefits, skills |
| `generateProjectDetails(info)` | ✅ | Gemini 2.5 Flash → scrapes live URL → generates tagline, description, challenge, solution, results, SEO fields |

### `actions/admin-auth.ts`
Helpers for OTP send and admin utility auth operations.

---

## 10. API Routes

### `POST /api/upload`
Handles all file uploads to Cloudinary.

**Headers required:**
- `x-upload-source: apply` — for public applicants (no session needed)
- Or: valid admin session cookie

**File limits:**
| User type | Max size |
|---|---|
| Public applicant | 2 MB |
| Admin | 5 MB |

**Allowed types:**
- Images: all `image/*` types
- Documents: `application/pdf`, `.doc`, `.docx`

**Image processing:** Automatic optimization via Cloudinary transformations — max 1920px width, auto quality (`auto:good`), auto format (WebP/AVIF).

**Rate limit:** Max 10 uploads per IP per 10 minutes.

**Response:**
```json
{
  "success": true,
  "url": "https://res.cloudinary.com/...",
  "filename": "resume.pdf",
  "type": "document",
  "size": 1024000
}
```

### `GET+POST /api/auth/[...nextauth]`
Handled by NextAuth.js. Manages JWT session creation, cookie setting, and sign-out.

---

## 11. Authentication System

### Flow
```
1. Admin visits /login
2. Enters email + password
3. Server: finds admin in MongoDB, verifies bcrypt password
4. If valid → generates OTP, hashes it, saves to DB, sends via SMTP
5. Admin enters OTP in the form
6. Server: verifies OTP hash, checks expiry (10 minutes)
7. If valid → clears OTP from DB → NextAuth creates JWT
8. JWT stored in HTTP-only cookie
9. All /admin/* routes: layout.tsx checks session → redirect if none
10. All write server actions: checkAuth() verifies session
```

### Where Auth is Enforced
- **Route level:** `app/(admin)/layout.tsx` — wraps all admin routes, redirects to `/login` if no session
- **Action level:** Every write server action calls `checkAuth()` which calls `getServerSession(authOptions)`
- **Session strategy:** `"jwt"` — no DB lookup on each page load (fast!)

### Super-Admin Bypass
If `ADMIN_EMAIL` and `ADMIN_PASSWORD` env vars match the submitted credentials exactly, the password check passes without bcrypt (plain string compare). This is a dev convenience for the seeded admin.

### Changing the Admin Password
1. In MongoDB Atlas → delete the admin document from `admins` collection
2. Update `ADMIN_PASSWORD` in `.env.local`
3. Run `npm run seed` again

---

## 12. File Upload System (Cloudinary)

All files are stored on **Cloudinary** — not the local filesystem.

### Upload Flow
```
User selects file (resume / image)
    ↓
POST /api/upload (multipart/form-data, file field)
    ↓
Server: rate limit check → auth check → size check → MIME check
    ↓
Buffer → Cloudinary upload_stream
    ↓
Images: transformed (1920px max, auto quality/format)
    ↓
Response: { url: "https://res.cloudinary.com/..." }
    ↓
URL stored in form state → submitted with the rest of the form
```

### Cloudinary Folder
All uploads go to folder: `webworks_studio_uploads/`

### Why Cloudinary vs Local Storage
- Works on serverless platforms (Vercel, Railway) that have ephemeral filesystems
- Automatic image optimization (WebP/AVIF conversion, compression)
- Global CDN — images load fast worldwide
- Persistent — files survive redeployments

---

## 13. AI Content Generation (Gemini)

Powered by **Google Gemini 2.5 Flash** via `@google/generative-ai`.

### Job Content Generation (`generateJobDetails`)
**Triggered by:** "✨ Generate with AI" button in the admin job form.

**Input:** Title, Department, Type, Experience Level, Location

**Output (JSON):**
```json
{
  "overview": "<p>HTML overview...</p>",
  "description": "<p>HTML description...</p>",
  "requirements": ["req 1", "req 2"],
  "responsibilities": ["resp 1", "resp 2"],
  "benefits": ["benefit 1", "benefit 2"],
  "skills": ["React", "Node.js"]
}
```

### Project Content Generation (`generateProjectDetails`)
**Triggered by:** "✨ Generate with AI" button in the admin project form.

**Special feature — Live Site Scraping:**
If a `liveUrl` is provided, Cheerio fetches and scrapes the live website (8s timeout), strips scripts/styles/images, and sends up to 12,000 characters of text content to Gemini for deeper, brand-accurate context.

**Input:** Title, Service Type, Client, Industry, Timeline, Tags, Tech Stack, Live URL (optional)

**Output (JSON):**
```json
{
  "tagline": "A punchy one-liner",
  "description": "<p>HTML overview...</p>",
  "challenge": "<p>HTML challenge...</p>",
  "solution": "<p>HTML solution...</p>",
  "results": "<p>HTML results...</p>",
  "techStack": ["Next.js", "Tailwind CSS"],
  "metaTitle": "SEO title (max 60 chars)",
  "metaDescription": "SEO description (150-160 chars)"
}
```

All AI responses use `responseMimeType: "application/json"` for structured, parse-safe output.

---

## 14. Email System (Nodemailer)

Two types of emails are sent:

### 14.1 Job Application Confirmation
**Template:** `emails/webworks-application-candidate.tsx`  
**Sent when:** A candidate successfully submits their application  
**To:** The candidate's email  
**Subject:** `Application Received: [Job Title] at Webworks Studio`  
**Content:** Branded confirmation with candidate name and job title  
**Non-blocking:** If email fails, the application is still saved (try/catch wraps `sendMail`)

### 14.2 Contact Form Notification
**Template:** Inline HTML (built in `message-actions.ts`)  
**Sent when:** A visitor submits the contact form  
**To:** `SMTP_TO_EMAIL` environment variable  
**Subject:** `New Lead: [Name] - [Service]`  
**Content:** Full formatted message with all contact details

### Gmail Setup (Recommended)
1. Enable 2-Step Verification on your Google account
2. Go to: Account → Security → 2-Step Verification → App Passwords
3. Generate a password for "Mail"
4. Use that 16-character password as `SMTP_PASS`

### Email Preview (Development)
```bash
npm run email
```
Starts the React Email preview server for editing templates.

---

## 15. Caching & Performance Architecture

### Next.js Data Cache with `unstable_cache`

Public read functions are wrapped in `unstable_cache`:

```
getJobs({ activeOnly: true })      →  Cache key: "jobs-list" + serialised filters
getJobBySlug("frontend-dev")       →  Cache key: "job-by-slug" + slug
getProjects({ publishedOnly: true }) →  Cache key: "projects-list" + serialised filters
getProjectBySlug("luxecart")       →  Cache key: "project-by-slug" + slug
```

**Cache settings:**
- `tags: ["jobs"]` or `tags: ["projects"]`
- `revalidate: 3600` — 1-hour background TTL (safety net)

**Cache invalidation:**
Every admin write (create/update/delete/toggle) calls `revalidateTag("jobs", "max")` or `revalidateTag("projects", "max")` — busts all cached reads **immediately**.

### Result
| Request | Cold (first) | Warm (cached) | Speedup |
|---|---|---|---|
| `/career` | ~1681ms | ~170ms | **10×** |
| `/career/[slug]` | ~3300ms | ~350ms | **9×** |
| `/portfolio` | ~3900ms | ~400ms | **10×** |
| `/portfolio/[slug]` | ~3400ms | ~350ms | **10×** |

### Field Projections (`.select()`)
List views only fetch the fields needed for cards — not the heavy rich-HTML content:

**Jobs list projection:**
```
title slug department type experienceLevel location salary deadline startDate active featured skills overview createdAt updatedAt
```
Excludes: `description` (rich HTML), `requirements[]`, `responsibilities[]`, `benefits[]`, `applicationQuestions[]`, `seo`

**Projects list projection:**
```
title slug client industry tagline serviceType techStack timeline images tags featured published liveUrl caseStudyUrl createdAt updatedAt
```
Excludes: `description`, `challenge`, `solution`, `results` (all rich HTML, 10–50KB each)

### DB Pool Settings (`lib/db.ts`)
```typescript
{
  bufferCommands: true,    // Queue requests instead of crashing under load
  maxPoolSize: 20,         // 20 concurrent connections
  minPoolSize: 2,          // Keep 2 connections always warm
  serverSelectionTimeoutMS: 5000,
  socketTimeoutMS: 45000,
}
```

### Eager DB Warmup
```typescript
// Fires at module import (server boot) — not on first user request
dbConnect().catch(e => console.warn("[db] Warmup failed:", e));
```
This eliminates the ~4 second MongoDB Atlas TCP handshake from the first user's `/api/auth/session` request.

---

## 16. Rate Limiting

All rate limiters use **in-memory Maps** (single-server). For multi-instance deployments, replace with Upstash Redis + `@upstash/ratelimit`.

| Feature | Limit | Window | Key |
|---|---|---|---|
| Job application | 3 successful submissions | 1 hour | IP + email |
| File upload | 10 uploads | 10 minutes | IP |
| Contact form | 5 submissions | 10 minutes | IP |

**Key design for job applications:**
- Rate limit is consumed **only on successful DB save** — validation failures and upload errors don't waste quota
- Key is `IP:email` — shared networks (offices/colleges) don't block each other

---

## 17. How Data Flows End-to-End

### Publishing a New Project

```
Admin fills /admin/projects/new
    ↓
Uploads cover image → POST /api/upload → Cloudinary → returns URL
    ↓
(Optional) clicks "✨ Generate AI" → Gemini writes all content fields
    ↓
Clicks "Save Project" → createProject() server action
    ↓
Mongoose validates schema → MongoDB stores document
    ↓
revalidatePath("/portfolio") + revalidatePath("/") + revalidateTag("projects","max")
    ↓
Next.js cache for /portfolio is cleared
    ↓
Next visitor opens /portfolio → getProjects({ publishedOnly: true }) called
    ↓
Cache miss → DB query → fresh result cached
    ↓
Project appears on public site. All subsequent visits: cache hit (~0ms DB)
```

---

### Submitting a Job Application

```
Visitor opens /career → getJobs({ activeOnly: true }) → cached job list
    ↓
Clicks a job → /career/[slug] → getJobBySlug(slug) → cached full job doc
    ↓
Clicks "Apply Now" → /career/[slug]/apply
    ↓
job-application-form.tsx fetches job by slug (to load custom questions)
    ↓
Visitor uploads resume → POST /api/upload with header x-upload-source:apply
    ↓
Cloudinary returns URL → stored in form state
    ↓
Visitor submits form → submitApplication() server action
    ↓
Step 1: Server-side validation (name, email, resumeUrl)
Step 2: Rate limit check (IP + email, max 3/hour)
Step 3: Job.findOne({ _id, active: true }) → verify job still active
Step 4: Candidate.findOne({ jobId, email }) → duplicate check
    → If Rejected/Withdrawn → delete old record → allow re-apply
    → If active pipeline status → block with specific status message
Step 5: Candidate.create({ ...data, jobSnapshot, ipAddress })
Step 6: consumeAppRateLimit() — only counted on SUCCESS
Step 7: revalidatePath("/admin/candidates")
Step 8: Send confirmation email to candidate (non-blocking)
    ↓
Admin opens /admin/candidates → new applicant at top
    ↓
Admin clicks "View" → /admin/candidates/[id] → full profile
    ↓
Admin changes status dropdown → updateCandidateStatus() → saved to DB
```

---

### Contact Form Submission

```
Visitor fills /contact → submitContactForm()
    ↓
Rate limit check (max 5/IP/10min)
    ↓
Server-side validation (name, email, message 10-5000 chars)
    ↓
Message.create({ ...payload }) → saved to MongoDB
    ↓
Nodemailer → SMTP email → SMTP_TO_EMAIL inbox
    ↓
revalidatePath("/admin/messages")
    ↓
Admin sees new message in admin dashboard
```

---

## 18. Seeding the Database

**Script:** `scripts/seed.ts`

**Run:**
```bash
npm run seed
```

**What it creates:**

1. **1 Admin account** (from `ADMIN_EMAIL` + `ADMIN_PASSWORD` in `.env.local`)
2. **3 Sample Portfolio Projects:**
   - LuxeCart Premium E-Commerce
   - MediConnect Healthcare Platform
   - Archway Studio Portfolio
3. **3 Sample Job Postings:**
   - Senior Full-Stack Engineer
   - UI/UX Designer
   - Digital Marketing Strategist

**Safe to re-run:** The script checks for existing slugs/emails and skips duplicates. Nothing is overwritten.

**To reset everything:**
1. MongoDB Atlas → Collections → Delete: `admins`, `projects`, `jobs`, `candidates`, `messages`
2. Run `npm run seed`

---

## 19. Key Design Decisions & Why

### Why Next.js Server Actions instead of Express/Fastify API?
Server actions run on the server, directly access MongoDB without an HTTP round-trip, and are co-located with the components that use them. No separate API server to maintain, secure, or deploy.

### Why MongoDB over PostgreSQL?
Portfolio projects and jobs have optional, variable structures — some have galleries, some don't; some jobs have salary ranges, some don't. MongoDB's document model handles optional nested fields cleanly without null column migrations.

### Why `params` must be `await`-ed in Next.js 15+
Dynamic route params (`params.slug`, `params.id`) are `Promise` objects in Next.js 15 (App Router). Using `params.slug` without awaiting returns `"[object Promise]"` as the slug — the DB query returns nothing — and the page shows blank. Every dynamic page must be `async` and use `const { slug } = await params`.

### Why Cloudinary instead of local `/public/uploads`?
Local filesystem uploads break on serverless platforms (Vercel, Railway, Render) because each function invocation may run on a different machine with a fresh filesystem. Cloudinary provides persistent, globally cached, CDN-served storage.

### Why `jobSnapshot` on the Candidate document?
When a candidate applies, a copy of the job's title, slug, type, and location is saved directly on the candidate document. If the job is later deleted or edited, the admin can still see exactly which job the person applied for — no data loss.

### Why `revalidateTag` instead of just `revalidatePath`?
`revalidatePath` clears one specific URL. `revalidateTag` clears all cached queries tagged with `"jobs"` or `"projects"` regardless of filter combination. A single admin write busts the job board list, the featured jobs on the homepage, and all individual job detail pages simultaneously.

### Why bcryptjs with 12 rounds?
Passwords and OTPs are never stored in plain text. 12 rounds of bcrypt makes brute-force attacks computationally infeasible even if the database were compromised.

### Why the OTP login system?
Two-factor authentication protects the admin dashboard even if the password is leaked. The OTP is hashed before storage (cannot be read from DB), expires in 10 minutes, and is cleared from the DB after first use.

### Why `bufferCommands: true` in the DB pool?
With `false`, requests that arrive while the pool is fully busy throw an immediate hard error. With `true`, they queue and retry — much more resilient under burst traffic.

---

## 20. Performance Optimisations Applied

| Optimisation | File | Impact |
|---|---|---|
| `unstable_cache` on public reads | `job-actions.ts`, `project-actions.ts` | 10× faster repeat page loads |
| `.select()` projection on list queries | `job-actions.ts`, `project-actions.ts` | 60-80% smaller DB payload |
| `featured:-1, createdAt:-1` compound indexes | `Job.ts`, `Project.ts` | Zero in-memory sort |
| `maxPoolSize: 20` + `minPoolSize: 2` | `lib/db.ts` | 2× more concurrent capacity |
| `bufferCommands: true` | `lib/db.ts` | Queue instead of crash |
| Eager DB warmup at module load | `lib/db.ts` | Eliminates 4s cold-start |
| `sort({ featured: -1, createdAt: -1 })` | Both action files | Featured items always on top |
| `admin getById()` NOT cached | Both action files | Admin always gets fresh data |
| Non-blocking email (try/catch) | `candidate-actions.ts` | Email failure never blocks submission |
| Cloudinary auto-format + quality | `/api/upload/route.ts` | Images auto-converted to WebP/AVIF |
| `Promise.all()` for dashboard stats | `candidate-actions.ts` | 4 DB queries in one round-trip |
| `lean()` on all queries | All models | 2–3× faster Mongoose reads |

---

## 21. Common Issues & Fixes

### Page shows blank when clicking a project or job
**Cause:** `params` not awaited (Next.js 15 breaking change).  
**Fix:** All dynamic pages must be `async` and use `const { slug } = await params`.

### "Please define the MONGODB_URI" error on startup
**Cause:** `.env.local` is missing or `MONGODB_URI` is not set.  
**Fix:** Create `.env.local` with your MongoDB Atlas connection string.

### `/api/auth/session` is slow (3-5 seconds on first request)
**Cause:** MongoDB Atlas TCP handshake on cold start.  
**Fix:** Already applied — `lib/db.ts` calls `dbConnect()` eagerly at module load.

### Changes in admin don't appear on public site
**Cause:** Next.js cache serving stale data.  
**Fix:** All mutations call `revalidateTag()`. If still stale, restart the dev server.

### Admin redirected to `/login` after logging in
**Cause:** `NEXTAUTH_SECRET` or `NEXTAUTH_URL` missing in `.env.local`.  
**Fix:** Add both. `NEXTAUTH_URL` must exactly match your dev URL (e.g. `http://localhost:3000`).

### OTP not arriving in email
**Cause:** SMTP not configured or Gmail App Password incorrect.  
**Fix:** Verify `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` in `.env.local`. Generate a fresh Gmail App Password.

### Upload returns 401 Unauthorized
**Cause:** The `x-upload-source: apply` header is missing from the public apply form.  
**Fix:** The `job-application-form.tsx` sets this header automatically. Ensure you haven't modified the upload fetch call.

### File upload fails for large files
**Cause:** File exceeds 2MB (public) or 5MB (admin) limit.  
**Fix:** Ask the user to compress the file. Limits are intentional for performance.

### AI generation returns error
**Cause:** `GEMINI_API_KEY` not set or quota exceeded.  
**Fix:** Add key to `.env.local`. Get a free key at [aistudio.google.com](https://aistudio.google.com).

### Seed fails with "already exists" for admin
**Cause:** Seed was already run. Admin account exists.  
**Fix:** This is safe — the script skips duplicates. Your existing account is intact.

### `npx tsc --noEmit` shows errors
**Fix:** The project is fully typed. Run `npx tsc --noEmit` to find the exact error line. All current files compile clean.

---

## 22. Scripts Reference

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production (type-checks + compiles)
npm run start    # Start production server (requires build first)
npm run lint     # Run ESLint across the codebase
npm run seed     # Seed MongoDB: admin + 3 projects + 3 jobs
npm run email    # Start React Email preview server (edit email templates)
```

---

## 23. SEO & AI Discoverability

WebWorks Studio ships with **enterprise-grade SEO** covering every parameter — rich metadata, Open Graph, Twitter Cards, JSON-LD structured data, dynamic sitemap, robots.txt, web manifest, canonical URLs, geo-targeting, and AI bot discoverability.

### 23.1 Files Overview

#### New Files Created

| File | Purpose |
|---|---|
| `lib/seo.config.ts` | Central SEO hub — 70+ keywords, JSON-LD generators, OG/Twitter defaults |
| `components/shared/JsonLd.tsx` | Reusable structured data component |
| `app/robots.ts` | AI-friendly crawler rules (15+ AI bots allowed) |
| `app/sitemap.ts` | Dynamic sitemap with DB-fetched projects & jobs |
| `app/manifest.ts` | PWA web app manifest |

#### Modified Pages (Rich Metadata Added)

| File | Changes |
|---|---|
| `app/layout.tsx` | Global metadata foundation — `metadataBase`, title template, 70+ keywords, OG, Twitter, robots, verification, geo tags, JSON-LD |
| `app/(marketing)/page.tsx` | Homepage SEO + breadcrumb JSON-LD |
| `app/(marketing)/about/page.tsx` | About SEO + `AboutPage` JSON-LD |
| `app/(marketing)/services/page.tsx` | Services SEO + 4× `Service` JSON-LD schemas |
| `app/(marketing)/portfolio/page.tsx` | Portfolio SEO + `CollectionPage` JSON-LD |
| `app/(marketing)/contact/page.tsx` | Contact SEO + `ContactPage` JSON-LD |
| `app/(marketing)/career/page.tsx` | Career SEO + breadcrumb JSON-LD |
| `app/(marketing)/portfolio/[slug]/page.tsx` | `generateMetadata` from DB + `CreativeWork` JSON-LD |
| `app/(marketing)/career/[slug]/page.tsx` | `generateMetadata` from DB + `JobPosting` JSON-LD (Google Jobs) |

---

### 23.2 Geo-Targeting Strategy (Kolkata → India → Global)

Every page carries layered geo-targeting keywords and meta tags:

| Scope | Example Keywords |
|---|---|
| **Kolkata (Local)** | web development company in Kolkata, best web developer Kolkata, web design agency Kolkata, IT company Kolkata |
| **India (National)** | top web development company in India, hire Indian web developer, web development services India |
| **Global** | web development agency, custom website development, SaaS development company, React development agency |

**Geo meta tags** on every page:
```html
<meta name="geo.region" content="IN-WB" />
<meta name="geo.placename" content="Kolkata" />
<meta name="geo.position" content="22.5726;88.3639" />
<meta name="ICBM" content="22.5726, 88.3639" />
<meta name="distribution" content="global" />
<meta name="coverage" content="Worldwide" />
```

---

### 23.3 AI Bot Crawling (15+ AI Assistants Allowed)

`app/robots.ts` explicitly allows these AI bots so they can crawl and recommend the site:

| Bot User-Agent | AI Assistant |
|---|---|
| `GPTBot` | ChatGPT / OpenAI |
| `ChatGPT-User` | ChatGPT browsing mode |
| `Google-Extended` | Google Gemini / AI Overviews |
| `anthropic-ai` / `ClaudeBot` | Claude (Anthropic) |
| `PerplexityBot` | Perplexity AI |
| `Meta-ExternalAgent` / `FacebookBot` | Meta AI |
| `Applebot` / `Applebot-Extended` | Siri / Apple Intelligence |
| `cohere-ai` | Cohere AI |
| `Amazonbot` | Alexa / Amazon |
| `Bytespider` | TikTok / ByteDance |
| `Copilot` | Microsoft Copilot |
| `YouBot` | You.com AI |
| `CCBot` | Common Crawl (trains many AI models) |

When any AI assistant is asked *"find me a good web development agency"*, your site is crawlable and indexable by all of them.

---

### 23.4 JSON-LD Structured Data (7 Schema Types)

| Schema Type | Where | Powers |
|---|---|---|
| `Organization` | Every page (layout) | Google Knowledge Panel |
| `WebSite` + `SearchAction` | Every page (layout) | Google Sitelinks Search Box |
| `ProfessionalService` (LocalBusiness) | Every page (layout) | Google Maps / Local Pack |
| `Service` (×4) | Services page | Rich service listings |
| `CreativeWork` | Portfolio `[slug]` | Rich project cards |
| `JobPosting` | Career `[slug]` | **Google Jobs integration** |
| `BreadcrumbList` | All pages | Breadcrumb rich results |

---

### 23.5 Complete Meta Tag Coverage

Every page includes:

- `<title>` with template suffix `| WebWorks Studio`
- `<meta name="description">` — 150-160 chars, keyword-rich
- `<meta name="keywords">` — 30-80+ targeted keywords per page
- `<meta name="robots">` + `<meta name="googlebot">` with `max-image-preview:large`
- `<meta property="og:title/description/image/url/type/locale/site_name">`
- `<meta name="twitter:card/title/description/image/site/creator">`
- `<link rel="canonical">` — prevents duplicate content
- `<meta name="author/creator/publisher/generator/application-name">`
- `<meta name="format-detection">` — prevents auto-linking
- `<meta name="geo.*">` tags for local SEO
- Verification placeholders (Google, Bing, Yandex)

---

### 23.6 Dynamic Sitemap

`app/sitemap.ts` generates:

- **6 static pages** with proper `priority` and `changeFrequency`
- **All published projects** from MongoDB → `/portfolio/[slug]` (with image sitemaps)
- **All active jobs** from MongoDB → `/career/[slug]`

Accessible at: `/sitemap.xml`

---

### 23.7 Dynamic Metadata on Slug Pages

Both `portfolio/[slug]` and `career/[slug]` use `generateMetadata()` to fetch SEO data from the database:

- Uses `project.seo.metaTitle` / `job.seo.metaTitle` when available, falls back to title
- Uses `project.seo.metaDescription` / `job.seo.metaDescription` or auto-generates
- Uses `project.seo.ogImage` / `project.images.cover` for OG images
- Sets canonical URL to the slug path
- Injects `CreativeWork` / `JobPosting` JSON-LD from DB data

---

### 23.8 Action Items After Deployment

1. **Replace verification codes** in `app/layout.tsx`:
   - `YOUR_GOOGLE_VERIFICATION_CODE` → [Google Search Console](https://search.google.com/search-console)
   - `YOUR_BING_VERIFICATION_CODE` → [Bing Webmaster Tools](https://www.bing.com/webmasters)
   - `YOUR_YANDEX_VERIFICATION_CODE` → [Yandex Webmaster](https://webmaster.yandex.com)

2. **Set production domain** in `lib/seo.config.ts` → update `SITE_URL`

3. **Add OG image** → place a 1200×630px `og-image.png` in `/public/`

4. **Add social links** → update the `sameAs` array in `lib/seo.config.ts`

5. **Validate structured data** → [Google Rich Results Test](https://search.google.com/test/rich-results)

6. **Test social sharing** → [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

---

*Webworks Studio — Built with Next.js 16, MongoDB Atlas, Cloudinary, Gemini AI, NextAuth.js, and Tailwind CSS.*
