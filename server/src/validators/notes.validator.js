import mongoose from "mongoose";
import ApiError from "../utils/ApiError.js";

const ALLOWED_FILTER_TYPES = new Set(["ALL", "W", "L"]);
const ALLOWED_TYPES = new Set(["W", "L"]);
const ALLOWED_TILTS = new Set(["-rotate-1", "rotate-1"]);
const ALLOWED_LANGUAGES = new Set([
  "cpp",
  "java",
  "python",
  "javascript",
  "typescript",
  "c",
  "go",
  "rust",
]);

const BG_CLASS_TO_COLOR_ID = {
  "bg-[#FFF8B8]": "yellow",
  "bg-[#FFD1E3]": "pink",
  "bg-[#CEF5FF]": "cyan",
  "bg-[#FFE2C2]": "peach",
  "bg-[#E5FBB8]": "lime",
  "bg-[#E8DEFF]": "lavender",
};

const ALLOWED_BG_COLORS = new Set(Object.values(BG_CLASS_TO_COLOR_ID));

export const validateNoteIdParam = (req, _res, next) => {
  const { id } = req.params;
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return next(new ApiError(400, "Invalid sticky note ID.", [], "INVALID_NOTE_ID"));
  }
  return next();
};

export const validateNoteQuery = (req, _res, next) => {
  const rawPage = Number.parseInt(req.query.page, 10);
  const rawLimit = Number.parseInt(req.query.limit, 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 50) : 9;

  const rawType = typeof req.query.type === "string" ? req.query.type.trim().toUpperCase() : "ALL";
  const type = ALLOWED_FILTER_TYPES.has(rawType) ? rawType : "ALL";

  req.validatedQuery = {
    page,
    limit,
    type,
  };
  return next();
};

export const validateNotePayload = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const errors = [];

  const type = typeof body.type === "string" ? body.type.trim().toUpperCase() : "W";
  if (!ALLOWED_TYPES.has(type)) {
    errors.push({
      field: "type",
      message: "Note type must be W (Win) or L (Lesson).",
    });
  }

  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title || title.length < 5 || title.length > 120) {
    errors.push({
      field: "title",
      message: "Title must be between 5 and 120 characters.",
    });
  }

  const rawBg = typeof body.bgFront === "string" ? body.bgFront.trim() : "yellow";
  const normalizedBg = BG_CLASS_TO_COLOR_ID[rawBg] || rawBg.toLowerCase();
  if (!ALLOWED_BG_COLORS.has(normalizedBg)) {
    errors.push({
      field: "bgFront",
      message: "Select a valid sticky note background color.",
    });
  }

  const language = typeof body.language === "string" ? body.language.trim().toLowerCase() : "cpp";
  if (!ALLOWED_LANGUAGES.has(language)) {
    errors.push({
      field: "language",
      message: "Unsupported programming language.",
    });
  }

  const quote = typeof body.quote === "string" ? body.quote.trim() : "";
  if (quote.length > 1000) {
    errors.push({
      field: "quote",
      message: "Quote cannot exceed 1000 characters.",
    });
  }

  const codeSnippet = typeof body.codeSnippet === "string" ? body.codeSnippet : "";
  if (codeSnippet.length > 15000) {
    errors.push({
      field: "codeSnippet",
      message: "Code snippet cannot exceed 15,000 characters.",
    });
  }

  const tilt = typeof body.tilt === "string" && ALLOWED_TILTS.has(body.tilt.trim())
    ? body.tilt.trim()
    : "rotate-1";

  if (errors.length > 0) {
    return next(new ApiError(400, errors[0].message, errors, "VALIDATION_ERROR"));
  }

  req.validatedBody = {
    type,
    badgeText: type,
    bgFront: normalizedBg,
    language,
    quote,
    title,
    codeSnippet,
    tilt,
  };
  return next();
};
