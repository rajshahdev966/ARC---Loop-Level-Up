import mongoose from "mongoose";

const ALLOWED_TYPES = ["L", "W"];
const ALLOWED_BG_COLORS = ["yellow", "pink", "cyan", "peach", "lime", "lavender"];
const ALLOWED_LANGUAGES = [
  "cpp",
  "java",
  "python",
  "javascript",
  "typescript",
  "c",
  "go",
  "rust",
];
const ALLOWED_TILTS = ["-rotate-1", "rotate-1"];

const notesSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    type: {
      type: String,
      required: [true, "Note type (W or L) is required."],
      enum: {
        values: ALLOWED_TYPES,
        message: "Type must be either W or L.",
      },
      default: "W",
    },
    badgeText: {
      type: String,
      enum: {
        values: ALLOWED_TYPES,
        message: "Badge text must be either W or L.",
      },
      default: function () {
        return this.type || "W";
      },
    },
    bgFront: {
      type: String,
      enum: {
        values: ALLOWED_BG_COLORS,
        message: "Invalid sticky note background color.",
      },
      default: "yellow",
    },
    language: {
      type: String,
      required: [true, "Syntax language is required."],
      enum: {
        values: ALLOWED_LANGUAGES,
        message: "Unsupported programming language.",
      },
      default: "cpp",
    },
    quote: {
      type: String,
      trim: true,
      maxlength: [1000, "Quote cannot exceed 1000 characters."],
      default: "",
    },
    title: {
      type: String,
      required: [true, "Title is required."],
      trim: true,
      minlength: [5, "Title must be at least 5 characters."],
      maxlength: [120, "Title cannot exceed 120 characters."],
    },
    codeSnippet: {
      type: String,
      maxlength: [15000, "Code snippet cannot exceed 15,000 characters."],
      default: "",
    },
    tilt: {
      type: String,
      enum: ALLOWED_TILTS,
      default: "rotate-1",
    },
  },
  { timestamps: true },
);

// Compound indexes for fast user-scoped aggregation pagination & filtering
notesSchema.index({ user: 1, createdAt: -1 });
notesSchema.index({ user: 1, type: 1, createdAt: -1 });

const notesModel = mongoose.model("notes", notesSchema);

export default notesModel;
