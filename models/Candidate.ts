import mongoose, { Schema, Document, Model } from "mongoose";

// ─── TypeScript Interface ───────────────────────────────────────────────────
export interface ICandidate extends Document {
  // Linked Job
  jobId: mongoose.Types.ObjectId;
  jobSnapshot?: {              // Snapshot at time of application (job may be deleted later)
    title: string;
    slug: string;
    type: string;
    location: string;
  };

  // Personal Information
  name: string;
  email: string;
  phone: string;
  photoUrl?: string;           // Profile photo URL

  // Professional Links
  resumeUrl: string;           // File URL (uploaded to /public/uploads or CDN)
  portfolioUrl?: string;       // Personal website / portfolio
  linkedinUrl?: string;        // LinkedIn profile URL
  githubUrl?: string;          // GitHub profile URL

  // Application Content
  coverLetter?: string;        // Free-form cover letter text
  expectedSalary?: string;     // e.g. "₹8-12 LPA", "$80K+"
  noticePeriod?: string;       // e.g. "Immediate", "30 days"
  yearsOfExperience?: number;

  // Custom Q&A (from job.applicationQuestions)
  answers?: {
    question: string;
    answer: string;
  }[];

  // Pipeline Status
  status: "Pending" | "Reviewing" | "Shortlisted" | "Interviewed" | "Offered" | "Accepted" | "Rejected" | "Withdrawn";
  
  // Admin Notes / Internal
  adminNotes?: string;         // Internal notes (not visible to applicant)
  reviewedBy?: string;         // Admin email who last reviewed
  reviewedAt?: Date;

  // Metadata
  source?: string;             // e.g. "Direct", "LinkedIn", "Referral"
  ipAddress?: string;          // For spam detection
  submittedAt: Date;

  // Timestamps
  createdAt: Date;
  updatedAt: Date;
}

// ─── Schema ────────────────────────────────────────────────────────────────
const CandidateSchema: Schema<ICandidate> = new Schema(
  {
    // ── Linked Job ──
    jobId: {
      type: Schema.Types.ObjectId,
      ref: "Job",
      required: [true, "Job ID is required"],
    },
    jobSnapshot: {
      title: { type: String },
      slug: { type: String },
      type: { type: String },
      location: { type: String },
    },

    // ── Personal Information ──
    name: {
      type: String,
      required: [true, "Applicant name is required"],
      trim: true,
      maxlength: [100, "Name must be 100 characters or less"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email"],
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
    },
    photoUrl: { type: String },

    // ── Professional Links ──
    resumeUrl: {
      type: String,
      required: [true, "Resume upload is required"],
    },
    portfolioUrl: { type: String, trim: true },
    linkedinUrl: { type: String, trim: true },
    githubUrl: { type: String, trim: true },

    // ── Application Content ──
    coverLetter: { type: String, trim: true },
    expectedSalary: { type: String, trim: true },
    noticePeriod: { type: String, trim: true },
    yearsOfExperience: { type: Number, min: 0 },

    // ── Custom Q&A ──
    answers: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],

    // ── Pipeline Status ──
    status: {
      type: String,
      enum: {
        values: ["Pending", "Reviewing", "Shortlisted", "Interviewed", "Offered", "Accepted", "Rejected", "Withdrawn"],
        message: "{VALUE} is not a valid status",
      },
      default: "Pending",
    },

    // ── Admin Internals ──
    adminNotes: { type: String, trim: true },
    reviewedBy: { type: String, trim: true },
    reviewedAt: { type: Date },

    // ── Metadata ──
    source: { type: String, trim: true, default: "Direct" },
    ipAddress: { type: String },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// ─── Indexes ────────────────────────────────────────────────────────────────
CandidateSchema.index({ jobId: 1, status: 1 });
CandidateSchema.index({ email: 1, jobId: 1 }, { unique: true }); // DB-level unique guard against race conditions
CandidateSchema.index({ status: 1 });
CandidateSchema.index({ submittedAt: -1 });
CandidateSchema.index({ createdAt: -1 });

// ─── Model ─────────────────────────────────────────────────────────────────
const Candidate: Model<ICandidate> =
  mongoose.models.Candidate || mongoose.model<ICandidate>("Candidate", CandidateSchema);

export default Candidate;
