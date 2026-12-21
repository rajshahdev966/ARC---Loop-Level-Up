import mongoose from "mongoose";

const lastVisitedSchema = new mongoose.Schema(
  {
    lessonId: {
      type: String,
      trim: true,
      maxlength: [80, "Lesson ID cannot exceed 80 characters."],
    },
    stage: {
      type: Number,
      min: 1,
      default: 1,
    },
    visitedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { _id: false },
);

const learnProgressSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
      unique: true,
      index: true,
    },
    completedLessons: {
      type: [String],
      default: [],
    },
    bookmarkedLessons: {
      type: [String],
      default: [],
    },
    // Future-ready fields for chapter milestones and resume-where-you-left-off
    completedChapters: {
      type: [String],
      default: [],
    },
    lastVisitedLesson: {
      type: lastVisitedSchema,
      default: null,
    },
    schemaVersion: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true },
);

const learnProgressModel = mongoose.model("learn_progress", learnProgressSchema);

export default learnProgressModel;
