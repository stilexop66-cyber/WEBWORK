import mongoose, { Schema, Document, Model } from "mongoose";

// ─── TypeScript Interface ───────────────────────────────────────────────────
export interface IProject extends Document {
  // Core Identity
  title: string;
  slug: string;

  // Client & Business Context
  client?: string;
  clientWebsite?: string;
  industry?: string;

  // Service Details
  serviceType: string;           // e.g. "Website Building", "E-Commerce", "Branding"
  techStack: string[];           // e.g. ["Next.js", "Tailwind", "Supabase"]
  timeline: string;              // e.g. "21 Days", "6 Weeks"

  // Content
  tagline?: string;              // Short punchy line shown on cards
  description: string;           // Rich HTML from the editor (full case study body)
  challenge?: string;            // Problem statement (HTML)
  solution?: string;             // What was built / how (HTML)
  results?: string;              // Outcome metrics (HTML)

  // Media
  images: {
    cover: string;               // Hero / OG image URL (required)
    thumbnail?: string;          // Card thumbnail (falls back to cover)
    gallery: string[];           // Additional screenshots / mockups
  };

  // Taxonomy & Discovery
  tags: string[];                // Free-form tags for filtering
  featured: boolean;             // Shown in homepage / featured section

  // SEO
  seo: {
    metaTitle?: string;
    metaDescription?: string;
    ogImage?: string;
  };

  // Live Links
  liveUrl?: string;
  caseStudyUrl?: string;

  // Visibility
  published: boolean;            // Draft vs Published

  // Timestamps (auto by Mongoose)
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ────────────────────────────────────────────────────────────────
const ProjectSchema: Schema<IProject> = new Schema(
  {
    // ── Core Identity ──
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [120, "Title must be 120 characters or less"],
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-safe (lowercase letters, numbers, hyphens)"],
    },

    // ── Client & Business Context ──
    client: { type: String, trim: true },
    clientWebsite: { type: String, trim: true },
    industry: { type: String, trim: true },

    // ── Service Details ──
    serviceType: {
      type: String,
      required: [true, "Service type is required"],
      trim: true,
    },
    techStack: {
      type: [String],
      default: [],
    },
    timeline: {
      type: String,
      required: [true, "Project timeline is required"],
      trim: true,
    },

    // ── Content ──
    tagline: { type: String, trim: true, maxlength: 200 },
    description: {
      type: String,
      required: [true, "Project description is required"],
    },
    challenge: { type: String },
    solution: { type: String },
    results: { type: String },

    // ── Media ──
    images: {
      cover: {
        type: String,
        required: [true, "A cover image is required"],
      },
      thumbnail: { type: String },
      gallery: { type: [String], default: [] },
    },

    // ── Taxonomy ──
    tags: { type: [String], default: [] },
    featured: { type: Boolean, default: false },

    // ── SEO ──
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      ogImage: { type: String },
    },

    // ── Live Links ──
    liveUrl: { type: String, trim: true },
    caseStudyUrl: { type: String, trim: true },

    // ── Visibility ──
    published: { type: Boolean, default: false },
  },
  {
    timestamps: true,
    // Optimise for common queries
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─── Indexes ────────────────────────────────────────────────────────────────
// Covers: find({ published: true }).sort({ featured: -1, createdAt: -1 })
// — the exact query used by the public portfolio page (publishedOnly filter).
ProjectSchema.index({ published: 1, featured: -1, createdAt: -1 });

// Covers: find({ featured: true, published: true }).sort({ featured: -1, createdAt: -1 })
// — homepage featured projects section.
ProjectSchema.index({ featured: 1, published: 1, createdAt: -1 });

// Covers: tag-based filtering on the portfolio page
ProjectSchema.index({ tags: 1 });

// ─── Model ─────────────────────────────────────────────────────────────────
const Project: Model<IProject> =
  mongoose.models.Project || mongoose.model<IProject>("Project", ProjectSchema);

export default Project;