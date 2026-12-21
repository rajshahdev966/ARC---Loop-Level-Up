import mongoose from "mongoose";

const ALLOWED_STATUSES = ["VILLAIN", "MID", "FINAL"];
const ALLOWED_TAPE_COLORS = ["lime", "cyan", "pink", "orange", "purple", "dark"];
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

const approachSchema = new mongoose.Schema(
  {
    tabName: {
      type: String,
      required: [true, "Approach tab name is required."],
      trim: true,
      minlength: [3, "Approach tab name must be at least 3 characters."],
      maxlength: [60, "Approach tab name cannot exceed 60 characters."],
    },
    name: {
      type: String,
      required: [true, "Approach name is required."],
      trim: true,
      minlength: [3, "Approach name must be at least 3 characters."],
      maxlength: [120, "Approach name cannot exceed 120 characters."],
    },
    language: {
      type: String,
      required: [true, "Approach language is required."],
      enum: {
        values: ALLOWED_LANGUAGES,
        message: "Unsupported programming language.",
      },
      default: "python",
    },
    code: {
      type: String,
      default: "",
      maxlength: [25000, "Code snippet cannot exceed 25,000 characters."],
    },
  },
  { _id: true },
);

const arcSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Problem title is required."],
      trim: true,
      minlength: [3, "Problem title must be at least 3 characters."],
      maxlength: [80, "Problem title cannot exceed 80 characters."],
    },
    quote: {
      type: String,
      required: [true, "Lore / description is required."],
      trim: true,
      minlength: [20, "Lore / description must be at least 20 characters."],
      maxlength: [500, "Lore / description cannot exceed 500 characters."],
    },
    status: {
      type: String,
      enum: {
        values: ALLOWED_STATUSES,
        message: "Status must be VILLAIN, MID, or FINAL.",
      },
      default: "VILLAIN",
    },
    tags: {
      type: [String],
      default: [],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length <= 12,
        message: "You can attach at most 12 topic tags.",
      },
    },
    tapeColor: {
      type: String,
      enum: {
        values: ALLOWED_TAPE_COLORS,
        message: "Invalid tape color.",
      },
      default: "lime",
    },
    tapeText: {
      type: String,
      trim: true,
      maxlength: [40, "Washi tape text cannot exceed 40 characters."],
      default: "",
    },
    approachArr: {
      type: [approachSchema],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: "At least one approach is required in approachArr.",
      },
    },
  },
  { timestamps: true },
);

// Compound indexes for fast user-scoped aggregation pagination & filtering
arcSchema.index({ user: 1, createdAt: -1 });
arcSchema.index({ user: 1, status: 1, createdAt: -1 });
arcSchema.index({ user: 1, tags: 1, createdAt: -1 });

const arcModel = mongoose.model("arc", arcSchema);

export default arcModel;
