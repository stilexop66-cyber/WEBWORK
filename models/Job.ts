import mongoose, { Schema, Document, Model } from "mongoose";

// ─── TypeScript Interface ───────────────────────────────────────────────────
export interface IJob extends Document {
  // Core Identity
  title: string;
  slug: string;

  // Classification
  department?: string;           // e.g. "Engineering", "Design", "Marketing"
  type: "Full-time" | "Part-time" | "Contract" | "Remote" | "Internship";
  experienceLevel: "Entry" | "Mid" | "Senior" | "Lead" | "Executive";
  location: string;              // e.g. "Remote", "New York, NY", "Hybrid – Kolkata"

  // Compensation
  salary?: {
    min?: number;
    max?: number;
    currency: string;            // e.g. "USD", "INR"
    period: "hourly" | "monthly" | "yearly";
    disclosed: boolean;          // if false, show "Competitive" on frontend
  };

  // Timeline
  deadline?: Date;               // Application close date (null = rolling)
  startDate?: string;            // e.g. "Immediately", "July 2025"

  // Content
  overview: string;              // Rich HTML summary shown on job card
  description?: string;          // Full rich HTML job description (detailed)
  requirements: string[];        // Array of bullet strings
  responsibilities: string[];    // Array of bullet strings
  benefits?: string[];           // Perks / benefits list
  skills?: string[];             // Must-have skill tags

  // Application Questions (custom per job)
  applicationQuestions?: {
    question: string;
    required: boolean;
    type: "text" | "textarea" | "select";
    options?: string[];          // for "select" type
  }[];

  // Status
  active: boolean;               // Shown on public job board
  featured: boolean;             // Highlighted / pinned

  // SEO
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
  };

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ────────────────────────────────────────────────────────────────
const JobSchema: Schema<IJob> = new Schema(
  {
    // ── Core Identity ──
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      maxlength: [120, "Title must be 120 characters or less"],
    },
    slug: {
      type: String,
      required: [true, "Job slug is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be URL-safe"],
    },

    // ── Classification ──
    department: { type: String, trim: true },
    type: {
      type: String,
      required: [true, "Job type is required"],
      enum: {
        values: ["Full-time", "Part-time", "Contract", "Remote", "Internship"],
        message: "{VALUE} is not a valid job type",
      },
      default: "Full-time",
    },
    experienceLevel: {
      type: String,
      required: [true, "Experience level is required"],
      enum: {
        values: ["Entry", "Mid", "Senior", "Lead", "Executive"],
        message: "{VALUE} is not a valid experience level",
      },
      default: "Mid",
    },
    location: {
      type: String,
      required: [true, "Location is required"],
      trim: true,
      default: "Remote",
    },

    // ── Compensation ──
    salary: {
      min: { type: Number },
      max: { type: Number },
      currency: { type: String, default: "USD" },
      period: {
        type: String,
        enum: ["hourly", "monthly", "yearly"],
        default: "yearly",
      },
      disclosed: { type: Boolean, default: false },
    },

    // ── Timeline ──
    deadline: { type: Date },
    startDate: { type: String, trim: true },

    // ── Content ──
    overview: {
      type: String,
      required: [true, "Job overview is required"],
      trim: true,
    },
    description: { type: String },
    requirements: { type: [String], default: [] },
    responsibilities: { type: [String], default: [] },
    benefits: { type: [String], default: [] },
    skills: { type: [String], default: [] },

    // ── Application Questions ──
    applicationQuestions: [
      {
        question: { type: String, required: true },
        required: { type: Boolean, default: false },
        type: {
          type: String,
          enum: ["text", "textarea", "select"],
          default: "text",
        },
        options: { type: [String], default: [] },
      },
    ],

    // ── Status ──
    active: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },

    // ── SEO ──
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─── Indexes ────────────────────────────────────────────────────────────────
// Covers: find({ active: true }).sort({ featured: -1, createdAt: -1 })
// — the exact query used by the public job board (activeOnly filter).
JobSchema.index({ active: 1, featured: -1, createdAt: -1 });

// Covers: find({}).sort({ featured: -1, createdAt: -1 })
// — admin list / featured-only queries without the active filter.
JobSchema.index({ featured: -1, createdAt: -1 });

// Covers: filter by job type and experience level
JobSchema.index({ type: 1, experienceLevel: 1 });

// Covers: skill-tag based filtering
JobSchema.index({ skills: 1 });

// ─── Model ─────────────────────────────────────────────────────────────────
const Job: Model<IJob> =
  mongoose.models.Job || mongoose.model<IJob>("Job", JobSchema);

export default Job;
