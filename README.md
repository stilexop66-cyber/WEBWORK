# WebWorks Studio — Full-Stack Agency Website

> A production-ready, full-stack agency website built with **Next.js 16**, **MongoDB Atlas**, and **NextAuth.js**.
> The owner can manage every detail of the site — projects, job postings, and candidate applications — from a private admin dashboard, without touching any code.

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack](#2-tech-stack)
3. [Project Structure](#3-project-structure)
4. [Environment Variables](#4-environment-variables)
5. [Getting Started](#5-getting-started)
6. [Database & Schemas](#6-database--schemas)
7. [Public Website Pages](#7-public-website-pages)
8. [Admin Dashboard](#8-admin-dashboard)
9. [Server Actions (Backend Logic)](#9-server-actions-backend-logic)
10. [API Routes](#10-api-routes)
11. [Authentication](#11-authentication)
12. [File Upload System](#12-file-upload-system)
13. [How Data Flows (End-to-End)](#13-how-data-flows-end-to-end)
14. [Admin Login Credentials](#14-admin-login-credentials)
15. [Seeding the Database](#15-seeding-the-database)
16. [Key Design Decisions & Why](#16-key-design-decisions--why)
17. [Common Issues & Fixes](#17-common-issues--fixes)

---

## 1. Project Overview

WebWorks Studio is a digital agency website with two completely separate experiences:

### Public Website (for visitors)
- **Homepage** — hero, services, portfolio highlights, careers CTA
- **Portfolio** — list of all published projects; click any to see full case study
- **Career** — list of all active job openings; click any to see full job description → apply
- **About, Services, Contact** — standard agency sections

### Admin Dashboard (for the owner)
- **Add / Edit / Delete Projects** — with cover image, gallery, tech stack, SEO fields
- **Add / Edit / Delete Jobs** — with full job details, salary, requirements, benefits, skills
- **View / Review / Update Candidates** — every person who applied, with their resume, answers, and status
- **No code required** — everything is push-button from the dashboard

---

## 2. Tech Stack

| Layer | Technology | Why |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Server components, server actions, file-based routing |
| **Language** | TypeScript | Type safety across the entire codebase |
| **Database** | MongoDB Atlas | Flexible schema for projects, jobs, candidates |
| **ODM** | Mongoose 9 | Schema validation and model layer for MongoDB |
| **Auth** | NextAuth.js v4 | Secure session-based admin authentication |
| **Password Hashing** | bcryptjs | Never store plain text passwords |
| **Styling** | Tailwind CSS v4 | Utility-first, fast styling |
| **Icons** | Lucide React | Consistent icon set |
| **File Uploads** | Next.js API Route + local `/public/uploads/` | Resume and image upload |
| **Seed Script** | tsx + dotenv | Populate DB with initial admin and sample data |

---

## 3. Project Structure

```
WEBWORKS STUDIO/
│
├── app/                          # Next.js App Router
│   ├── (marketing)/              # Route group: public website
│   │   ├── page.tsx              # Homepage
│   │   ├── about/                # About page
│   │   ├── services/             # Services page
│   │   ├── contact/              # Contact page
│   │   ├── portfolio/
│   │   │   ├── page.tsx          # Portfolio listing (all published projects)
│   │   │   └── [slug]/
│   │   │       └── page.tsx      # Individual project case study page
│   │   └── career/
│   │       ├── page.tsx          # Careers listing (all active jobs)
│   │       └── [slug]/
│   │           ├── page.tsx      # Individual job description page
│   │           └── apply/
│   │               └── page.tsx  # Job application form page
│   │
│   ├── (admin)/                  # Route group: admin dashboard
│   │   ├── layout.tsx            # Admin layout (auth guard + sidebar + header)
│   │   ├── dashboard/
│   │   │   └── page.tsx          # Dashboard overview stats
│   │   ├── projects/
│   │   │   ├── page.tsx          # List all projects
│   │   │   ├── new/page.tsx      # Add new project form
│   │   │   └── [id]/edit/page.tsx # Edit existing project
│   │   ├── jobs/
│   │   │   ├── page.tsx          # List all jobs
│   │   │   ├── new/page.tsx      # Add new job form
│   │   │   └── [id]/edit/page.tsx # Edit existing job
│   │   └── candidates/
│   │       ├── page.tsx          # List all candidates
│   │       └── [id]/page.tsx     # Full candidate profile view
│   │
│   ├── (auth)/
│   │   └── login/page.tsx        # Admin login page
│   │
│   └── api/
│       ├── auth/[...nextauth]/   # NextAuth.js handler
│       └── upload/route.ts       # File upload API endpoint
│
├── components/
│   ├── admin/                    # Dashboard UI components
│   │   ├── dashboard-sidebar.tsx     # Black sidebar with nav links
│   │   ├── admin-header.tsx          # Top bar with admin name + avatar
│   │   ├── admin-notes-form.tsx      # Save private notes on candidates
│   │   ├── candidate-status-select.tsx # Status dropdown (8 stages)
│   │   ├── data-table.tsx            # Reusable searchable table
│   │   ├── delete-candidate-button.tsx
│   │   ├── delete-job-button.tsx
│   │   ├── delete-project-button.tsx
│   │   ├── job-edit-form.tsx         # Full job editor form
│   │   └── project-form.tsx          # Full project editor form
│   │
│   └── marketing/                # Public website components
│       ├── home/                 # Homepage sections
│       ├── about/                # About sections
│       ├── services/             # Services sections
│       ├── contact/              # Contact form
│       ├── shared/               # Navbar, footer, CTA section
│       ├── portfolio/
│       │   ├── portfolio-grid.tsx    # Grid of published projects (from DB)
│       │   ├── portfolio-hero.tsx    # Portfolio page hero
│       │   ├── project-hero.tsx      # Project detail hero (from DB by slug)
│       │   └── project-details.tsx   # Full case study (from DB by slug)
│       └── careers/
│           ├── careers-hero.tsx      # Careers page hero
│           ├── careers-positions.tsx # List of active jobs (from DB)
│           ├── job-details.tsx       # Full job description (from DB by slug)
│           └── job-application-form.tsx # Apply form with resume upload
│
├── actions/                      # Next.js Server Actions (all DB logic)
│   ├── project-actions.ts        # CRUD for projects
│   ├── job-actions.ts            # CRUD for jobs
│   ├── candidate-actions.ts      # CRUD for candidates
│   └── admin-auth.ts             # Auth helper
│
├── models/                       # Mongoose schemas
│   ├── Admin.ts                  # Admin user model
│   ├── Project.ts                # Portfolio project model
│   ├── Job.ts                    # Job posting model
│   └── Candidate.ts              # Job application/candidate model
│
├── lib/
│   ├── db.ts                     # MongoDB connection (cached for serverless)
│   ├── auth.ts                   # NextAuth configuration
│   └── utils.ts                  # Utility helpers
│
├── scripts/
│   └── seed.ts                   # Database seeder (run once to populate)
│
├── public/
│   └── uploads/                  # Uploaded files (resumes, images)
│
├── .env.local                    # Environment variables (secret, never commit)
├── next.config.ts                # Next.js config (15MB body limit for uploads)
├── tailwind.config.ts            # Tailwind custom fonts and tokens
└── package.json                  # Dependencies and scripts
```

---

## 4. Environment Variables

Create a `.env.local` file in the root with these values:

```env
# MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority

# NextAuth — generate a random secret: openssl rand -base64 32
NEXTAUTH_SECRET=your-random-secret-here

# The URL where your app is running
NEXTAUTH_URL=http://localhost:3000

# Admin credentials for first-time seed
ADMIN_EMAIL=admin@webworks.com
ADMIN_PASSWORD=your-secure-password
```

> **Never commit `.env.local` to git.** It is already in `.gitignore`.

---

## 5. Getting Started

### Step 1 — Install Dependencies
```bash
npm install
```

### Step 2 — Set Up Environment Variables
Copy the variables from Section 4 above into a new `.env.local` file at the project root.

### Step 3 — Seed the Database
This creates the admin account and populates sample projects and jobs:
```bash
npm run seed
```
You will see output confirming the admin email and password.

### Step 4 — Start the Dev Server
```bash
npm run dev
```
Open `http://localhost:3000` in your browser.

### Step 5 — Log Into the Dashboard
Go to `http://localhost:3000/login` and sign in with your admin credentials.

---

## 6. Database & Schemas

There are **4 MongoDB collections**:

---

### Admin
Stores the single admin login account.

| Field | Type | Notes |
|---|---|---|
| `email` | String | Unique, lowercase |
| `password` | String | Bcrypt-hashed, never plain text |
| `role` | String | Always `"admin"` |

---

### Project
Stores all portfolio case studies.

| Field | Type | Notes |
|---|---|---|
| `title` | String | Required |
| `slug` | String | Unique URL identifier (e.g. `luxecart-ecommerce`) |
| `client` | String | Client company name |
| `clientWebsite` | String | Client's website URL |
| `industry` | String | e.g. "Healthcare / SaaS" |
| `serviceType` | String | Required (e.g. "E-Commerce Development") |
| `techStack` | [String] | Array of technologies used |
| `timeline` | String | e.g. "42 Days" |
| `tagline` | String | One-line summary shown on listing |
| `description` | String | Rich HTML — full project overview |
| `challenge` | String | Rich HTML — the problem faced |
| `solution` | String | Rich HTML — what was built |
| `results` | String | Rich HTML — measurable outcomes |
| `images.cover` | String | URL to main cover image |
| `images.thumbnail` | String | URL to card thumbnail |
| `images.gallery` | [String] | Array of gallery image URLs |
| `tags` | [String] | Topic tags |
| `featured` | Boolean | Show on homepage highlights |
| `published` | Boolean | Show on public portfolio page |
| `liveUrl` | String | Live website URL |
| `seo.metaTitle` | String | Page `<title>` tag |
| `seo.metaDescription` | String | Page meta description |

---

### Job
Stores all career openings shown on the public careers page.

| Field | Type | Notes |
|---|---|---|
| `title` | String | Required (e.g. "Senior Full-Stack Engineer") |
| `slug` | String | Unique URL identifier |
| `department` | String | e.g. "Engineering" |
| `type` | Enum | `Full-time / Part-time / Contract / Remote / Internship` |
| `experienceLevel` | Enum | `Entry / Mid / Senior / Lead / Executive` |
| `location` | String | Required (e.g. "Remote (India)") |
| `salary.min` | Number | Minimum salary |
| `salary.max` | Number | Maximum salary |
| `salary.currency` | String | e.g. "INR" or "USD" |
| `salary.period` | Enum | `hourly / monthly / yearly` |
| `salary.disclosed` | Boolean | Whether to show salary publicly |
| `deadline` | Date | Application closing date |
| `startDate` | String | e.g. "Immediately" |
| `overview` | String | Required — short intro paragraph |
| `description` | String | Rich HTML — detailed role description |
| `requirements` | [String] | Array of requirement bullet points |
| `responsibilities` | [String] | Array of responsibility bullet points |
| `benefits` | [String] | Array of benefit bullet points |
| `skills` | [String] | Required skill tags |
| `applicationQuestions` | [Object] | Custom screening questions for applicants |
| `active` | Boolean | `true` = shows on public careers page |
| `featured` | Boolean | Pinned to top of listing |
| `seo.metaTitle` | String | Page `<title>` |
| `seo.metaDescription` | String | Page meta description |

---

### Candidate
Stores every job application submitted through the public form.

| Field | Type | Notes |
|---|---|---|
| `jobId` | ObjectId | Reference to the Job document |
| `jobSnapshot` | Object | Copy of job title/type/location at time of apply (in case job is deleted later) |
| `name` | String | Full name |
| `email` | String | Lowercased, deduplicated per job |
| `phone` | String | Phone number |
| `photoUrl` | String | Profile photo URL (optional) |
| `resumeUrl` | String | Required — path to uploaded PDF/DOCX |
| `portfolioUrl` | String | Optional link |
| `linkedinUrl` | String | Optional LinkedIn profile |
| `githubUrl` | String | Optional GitHub profile |
| `coverLetter` | String | Optional text statement |
| `expectedSalary` | String | Candidate's salary expectation |
| `noticePeriod` | String | e.g. "30 days" |
| `yearsOfExperience` | Number | |
| `answers` | [Object] | Array of `{ question, answer }` pairs (from job screening questions) |
| `status` | Enum | `Pending / Reviewing / Shortlisted / Interviewed / Offered / Accepted / Rejected / Withdrawn` |
| `source` | String | e.g. "Direct", "LinkedIn" |
| `adminNotes` | String | Private notes only visible to admin |
| `reviewedBy` | String | Admin email of who last changed status |
| `reviewedAt` | Date | When status was last changed |
| `submittedAt` | Date | When the form was submitted |

---

## 7. Public Website Pages

### Homepage — `/`
- Displays hero, services overview, featured portfolio projects, careers CTA
- Featured projects are fetched with `getProjects({ featuredOnly: true })`

### Portfolio Listing — `/portfolio`
- Fetches all projects where `published: true`
- Each card shows cover image, service type, title, tagline → links to `/portfolio/[slug]`
- Component: `components/marketing/portfolio/portfolio-grid.tsx`

### Project Detail — `/portfolio/[slug]`
- `params` is awaited (Next.js 15 requirement)
- Fetches project from MongoDB by slug using `getProjectBySlug(slug)`
- Sections: Title → Full-width cover image → Overview → Challenge → Solution → Results → Gallery → Previous/Next navigation
- Sticky sidebar: client, service type, tech stack tags, live site button
- Components: `project-hero.tsx` + `project-details.tsx`

### Careers Listing — `/career`
- Fetches all jobs where `active: true`
- Each card shows title, overview, type, location, deadline, salary → links to `/career/[slug]`
- Component: `components/marketing/careers/careers-positions.tsx`

### Job Detail — `/career/[slug]`
- `params` is awaited (Next.js 15 requirement)
- Fetches job from MongoDB by slug using `getJobBySlug(slug)`
- Sections: Title + meta badges → About the Role → Requirements → Responsibilities → What We Offer → Skills → Apply CTA
- Sticky sidebar: job summary card with all key info + Apply button
- Component: `components/marketing/careers/job-details.tsx`

### Apply Page — `/career/[slug]/apply`
- `params` is awaited (Next.js 15 requirement)
- Shows the full application form pre-linked to the correct job slug
- Form fetches the live job (to load custom screening questions dynamically)
- Component: `components/marketing/careers/job-application-form.tsx`

---

## 8. Admin Dashboard

Access at `http://localhost:3000/login`

All admin pages are protected — if not logged in, you are redirected to `/login` automatically.

### Sidebar Navigation
- **Add Projects** → `/admin/projects/new`
- **All Projects** → `/admin/projects`
- **Candidates** → `/admin/candidates`
- **Logout** → signs out and redirects to homepage

---

### Projects

#### All Projects — `/admin/projects`
- Table of all projects (published and drafts)
- Columns: title, slug, service type, featured/published status, edit + delete buttons
- Delete button confirms before removing from DB

#### Add New Project — `/admin/projects/new`
- Fields: Title, Slug (auto-generated), Client, Client Website, Industry, Service Type, Tech Stack (tag input), Timeline, Tagline
- Rich text for: Description, Challenge, Solution, Results
- Image uploads: Cover Image, Thumbnail, Gallery (up to 6 images)
- SEO: Meta Title, Meta Description
- Toggles: Published, Featured
- On save → calls `createProject()` server action → redirects to projects list

#### Edit Project — `/admin/projects/[id]/edit`
- Same form, pre-filled with existing data
- On save → calls `updateProject()` server action

---

### Jobs

#### All Jobs — `/admin/jobs`
- Table of all jobs
- Columns: title, slug, type, location, deadline, open/closed status, edit + delete buttons

#### Add New Job — `/admin/jobs/new`
- Fields: Title, Slug, Department, Type, Experience Level, Location, Start Date, Deadline
- Salary: min, max, currency, period, disclosed toggle
- Bullet editors: Requirements, Responsibilities, Benefits (add/remove per bullet)
- Tag input: Skills
- Rich text: Overview, Description
- Toggles: Active (open/close posting), Featured
- On save → calls `createJob()` server action

#### Edit Job — `/admin/jobs/[id]/edit`
- Same form, pre-filled
- On save → calls `updateJob()` server action

---

### Candidates

#### All Candidates — `/admin/candidates`
- Table of all applicants sorted by most recent
- Columns: name, applied date, position applying for, email, phone, status badge, view button
- Click view → goes to full candidate profile

#### Candidate Profile — `/admin/candidates/[id]`
The most important admin page. Shows everything about the applicant:

**Contact Info**
- Full name, email (clickable mailto link), phone (clickable tel link), location

**Professional Links**
- Resume → opens PDF/DOCX in new tab
- Portfolio URL, LinkedIn, GitHub (if provided)

**Application Details**
- Years of experience, expected salary, notice period
- Applied for which job, on what date, from which source

**Screening Answers**
- Every question from the job application shown with the candidate's answer

**Cover Letter**
- Full text if provided

**Status Pipeline**
- Dropdown to change status: `Pending → Reviewing → Shortlisted → Interviewed → Offered → Accepted → Rejected → Withdrawn`
- Auto-saves to DB, records who changed it and when

**Admin Notes**
- Private textarea (only visible to admin, never to the candidate)
- Save button stores notes in MongoDB

**Delete Button**
- Permanently removes the candidate application with confirmation dialog

---

## 9. Server Actions (Backend Logic)

All database operations happen through **Next.js Server Actions** — no separate Express/API server needed.

### `actions/project-actions.ts`

| Function | Auth Required | Description |
|---|---|---|
| `getProjects(filters)` | No | Get all projects. Pass `{ publishedOnly: true }` for public pages |
| `getProjectBySlug(slug)` | No | Get one project by slug (for public detail page) |
| `getProjectById(id)` | No | Get one project by MongoDB `_id` (for admin edit form) |
| `createProject(data)` | ✅ Yes | Create new project, validates slug uniqueness |
| `updateProject(id, data)` | ✅ Yes | Update project, validates slug uniqueness |
| `toggleProjectPublished(id, bool)` | ✅ Yes | Quick publish/unpublish |
| `toggleProjectFeatured(id, bool)` | ✅ Yes | Quick feature/unfeature |
| `deleteProject(id)` | ✅ Yes | Permanently delete |

### `actions/job-actions.ts`

| Function | Auth Required | Description |
|---|---|---|
| `getJobs(filters)` | No | Get all jobs. Pass `{ activeOnly: true }` for public page |
| `getJobBySlug(slug)` | No | Get one job by slug (for public detail page) |
| `getJobById(id)` | No | Get one job by `_id` (for admin edit form) |
| `createJob(data)` | ✅ Yes | Create new job posting |
| `updateJob(id, data)` | ✅ Yes | Update job posting |
| `toggleJobActive(id, bool)` | ✅ Yes | Open/close posting instantly |
| `toggleJobFeatured(id, bool)` | ✅ Yes | Feature/unfeature job |
| `deleteJob(id)` | ✅ Yes | Permanently delete |

### `actions/candidate-actions.ts`

| Function | Auth Required | Description |
|---|---|---|
| `submitApplication(data)` | No | Public apply form submission. Checks job is active, prevents duplicate email |
| `getCandidates(filters)` | ✅ Yes | Get all candidates. Filter by jobId or status |
| `getCandidateById(id)` | ✅ Yes | Full candidate profile for admin detail view |
| `updateCandidateStatus(id, status)` | ✅ Yes | Move candidate through pipeline stages |
| `updateCandidateNotes(id, notes)` | ✅ Yes | Save private admin notes |
| `deleteCandidate(id)` | ✅ Yes | Permanently remove application |

---

## 10. API Routes

### `POST /api/upload`
Handles file uploads (resumes and images).

- Accepts: `multipart/form-data` with a `file` field
- Validates: file type (JPEG, PNG, GIF, WEBP, PDF, DOC, DOCX) and size (max 15MB)
- Saves to: `/public/uploads/[timestamp]-[filename]`
- Returns: `{ url: "/uploads/filename.pdf" }`

> Files are stored locally in `/public/uploads/`. For production, replace with cloud storage (Cloudinary, AWS S3, etc.).

### `GET/POST /api/auth/[...nextauth]`
Handled automatically by NextAuth.js. Manages session creation, JWT tokens, and sign-out.

---

## 11. Authentication

**How it works:**

1. Admin visits `/login` and submits email + password
2. NextAuth calls the `authorize` function in `lib/auth.ts`
3. It finds the admin in MongoDB by email, compares the hashed password using `bcryptjs`
4. If valid → creates a session JWT stored in a cookie
5. All admin pages check for a valid session. If none → redirect to `/login`

**Where auth is enforced:**
- `app/(admin)/layout.tsx` — the layout wraps all `/admin/*` and `/dashboard/*` routes and redirects unauthenticated users
- All server actions that write to the DB call `checkAuth()` which verifies the session using `getServerSession(authOptions)`

**Only one admin account** is supported. To change the password, re-run the seed with a different `ADMIN_PASSWORD` in `.env.local` (delete the old admin first in MongoDB Atlas).

---

## 12. File Upload System

The upload system is in `app/api/upload/route.ts`.

**Flow for resume upload:**
1. User drags a PDF/DOCX onto the drop zone in the apply form
2. Form calls `POST /api/upload` with `FormData`
3. Server validates MIME type and file size (max 15MB set in `next.config.ts`)
4. File saved to `/public/uploads/` with a timestamp prefix
5. API returns the file URL (e.g. `/uploads/1717123456789-resume.pdf`)
6. URL stored in the form state and submitted with the rest of the application

**Flow for project/image upload:**
Same system — used in the admin project form for cover image, thumbnail, and gallery images.

**Allowed file types:**
- Images: `image/jpeg`, `image/png`, `image/gif`, `image/webp`
- Documents: `application/pdf`, `application/msword`, `application/vnd.openxmlformats-officedocument.wordprocessingml.document`

---

## 13. How Data Flows (End-to-End)

### Adding a Project (Admin → Public)

```
Admin fills form at /admin/projects/new
    ↓
Uploads cover image → POST /api/upload → saved to /public/uploads/
    ↓
Clicks "Save Project" → createProject() server action runs
    ↓
MongoDB stores the project document
    ↓
revalidatePath("/portfolio") clears the Next.js cache
    ↓
Visitor opens /portfolio → portfolio-grid.tsx runs getProjects({ publishedOnly: true })
    ↓
Project appears on the public site instantly
```

---

### Applying for a Job (Visitor → Admin)

```
Visitor opens /career → careers-positions.tsx runs getJobs({ activeOnly: true })
    ↓
Visitor clicks a job → /career/[slug] → slug awaited from params
    ↓
job-details.tsx runs getJobBySlug(slug) → shows full job from DB
    ↓
Visitor clicks "Apply Now" → /career/[slug]/apply
    ↓
job-application-form.tsx fetches job by slug to load custom questions
    ↓
Visitor uploads resume → POST /api/upload → gets back file URL
    ↓
Visitor submits form → submitApplication() server action runs
    ↓
Checks: is job still active? Is email a duplicate?
    ↓
MongoDB stores Candidate document (with jobSnapshot, all answers, resume URL)
    ↓
Admin opens /admin/candidates → sees new applicant at the top
    ↓
Admin clicks "View" → /admin/candidates/[id] → full profile with status dropdown
    ↓
Admin changes status → updateCandidateStatus() → saved to DB
```

---

## 14. Admin Login Credentials

Default credentials set by the seed script:

| Field | Value |
|---|---|
| **URL** | `http://localhost:3000/login` |
| **Email** | `admin@webworks.com` (or your `ADMIN_EMAIL` in `.env.local`) |
| **Password** | `admin123` (or your `ADMIN_PASSWORD` in `.env.local`) |

> **Change these before going to production.** Update `ADMIN_PASSWORD` in `.env.local`, delete the admin document in MongoDB Atlas, and re-run `npm run seed`.

---

## 15. Seeding the Database

The seed script is at `scripts/seed.ts`.

**What it creates:**
- 1 Admin account (from `ADMIN_EMAIL` + `ADMIN_PASSWORD` in `.env.local`)
- 3 sample portfolio projects (LuxeCart, MediConnect, Archway Studio)
- 3 sample job postings (Senior Full-Stack Engineer, UI/UX Designer, Digital Marketing Strategist)

**Run it:**
```bash
npm run seed
```

The script is **safe to re-run** — it skips any records that already exist (checks by slug/email).

**To reset everything:**
1. Open MongoDB Atlas → your cluster → Collections
2. Delete the `admins`, `projects`, `jobs`, and `candidates` collections
3. Run `npm run seed` again

---

## 16. Key Design Decisions & Why

### Why Next.js Server Actions instead of a separate API?
Server actions run on the server, can directly access MongoDB, and are co-located with the components. There is no need to build and maintain a separate Express/Fastify API. Less code, fewer endpoints to secure.

### Why MongoDB instead of PostgreSQL?
Portfolio projects and job postings have varying structures (some have galleries, some don't; some jobs have salary, some don't). MongoDB's flexible schema handles optional fields cleanly without nullable column migrations.

### Why `params` must be `await`-ed in Next.js 15+
In Next.js 15 (App Router), dynamic route params (`params.slug`, `params.id`) are `Promise` objects, not plain strings. If you use `params.slug` without awaiting, you get `"[object Promise]"` as the slug — the DB query finds nothing — and the page shows blank. Every dynamic page must be `async` and use `const { slug } = await params`.

### Why `revalidatePath` after every mutation
Next.js caches server component output by default. After creating or updating a project/job, `revalidatePath` is called to tell Next.js to regenerate that page on the next request. Without this, visitors would see stale data even after the admin saved changes.

### Why job data is snapshotted on the candidate document
When a candidate applies, a copy of the job's title, slug, type, and location is saved on the candidate document itself (`jobSnapshot`). If the job is later deleted, the admin can still see what job the person applied for.

### Why bcryptjs for passwords?
Passwords are never stored in plain text. `bcryptjs.hash(password, 12)` applies 12 rounds of salted hashing. Even if the MongoDB database were compromised, the hacker cannot recover the original password.

### Why 15MB body limit in `next.config.ts`
Resumes as PDFs can be large. The default Next.js body parser limit is too small. Setting `bodySizeLimit: "15mb"` in the API config allows candidates to upload real resume files.

### Why `connectToDatabase` is cached
MongoDB connections are expensive to create. The `lib/db.ts` file caches the connection in `global.mongoose` so that serverless function cold starts reuse the existing connection instead of opening a new one on every request.

---

## 17. Common Issues & Fixes

### Page is blank when clicking a project or job
**Cause:** The `params` object was not awaited.
**Fix:** All dynamic pages must be `async` and use `const { slug } = await params`.

### "Please define the MONGODB_URI" error on startup
**Cause:** `.env.local` is missing or `MONGODB_URI` is not set.
**Fix:** Create `.env.local` with your MongoDB Atlas connection string.

### File upload returns 413 error
**Cause:** File is larger than the body size limit.
**Fix:** `next.config.ts` has `bodySizeLimit: "15mb"`. Do not upload files over 15MB.

### Changes in admin don't appear on public site
**Cause:** Next.js cache is serving old data.
**Fix:** All server actions call `revalidatePath()` after mutations. If still seeing old data, restart the dev server.

### Admin is redirected to login even after logging in
**Cause:** `NEXTAUTH_SECRET` or `NEXTAUTH_URL` is not set in `.env.local`.
**Fix:** Add both variables. `NEXTAUTH_URL` must match the URL you are visiting exactly (e.g. `http://localhost:3000`).

### Seed fails with "already exists" for admin
**Cause:** The seed was already run before. The admin account already exists.
**Fix:** This is safe — the script skips duplicates. Your existing admin is intact.

### `npx tsc --noEmit` shows errors
**Cause:** A type mismatch somewhere.
**Fix:** The project is fully typed. Run `npx tsc --noEmit` to find and fix any type errors before deploying.

---

## Scripts Reference

```bash
npm run dev          # Start development server at localhost:3000
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run seed         # Seed MongoDB with admin + sample data
```

---

*WebWorks Studio — Built with Next.js 16, MongoDB Atlas, NextAuth.js, and Tailwind CSS.*
