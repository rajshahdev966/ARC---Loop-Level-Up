import mongoose from "mongoose";
import ApiError from "../utils/ApiError.js";

const ALLOWED_FILTER_STATUSES = new Set(["ALL", "VILLAIN", "MID", "FINAL"]);
const ALLOWED_STATUSES = new Set(["VILLAIN", "MID", "FINAL"]);
const ALLOWED_TAPE_COLORS = new Set(["lime", "cyan", "pink", "orange", "purple", "dark"]);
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

export const validateArcIdParam = (req, _res, next) => {
  const { id } = req.params;
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return next(new ApiError(400, "Invalid arc ID.", [], "INVALID_ARC_ID"));
  }
  return next();
};

export const validateArcQuery = (req, _res, next) => {
  const rawPage = Number.parseInt(req.query.page, 10);
  const rawLimit = Number.parseInt(req.query.limit, 10);
  const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
  const limit = Number.isFinite(rawLimit) && rawLimit > 0 ? Math.min(rawLimit, 50) : 9;

  const rawStatus = typeof req.query.status === "string" ? req.query.status.trim().toUpperCase() : "ALL";
  const status = ALLOWED_FILTER_STATUSES.has(rawStatus) ? rawStatus : "ALL";

  const topic = typeof req.query.topic === "string" ? req.query.topic.trim() : "";
  const search = typeof req.query.search === "string" ? req.query.search.trim().slice(0, 100) : "";

  req.validatedQuery = {
    page,
    limit,
    status,
    topic,
    search,
  };
  return next();
};

export const validateArcPayload = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const errors = [];

  const title = typeof body.title === "string" ? body.title.trim() : "";
  if (!title || title.length < 3 || title.length > 80) {
    errors.push({
      field: "title",
      message: "Problem title must be between 3 and 80 characters.",
    });
  }

  const rawQuote = typeof body.quote === "string" ? body.quote : body.description;
  const quote = typeof rawQuote === "string" ? rawQuote.trim() : "";
  if (!quote || quote.length < 20 || quote.length > 500) {
    errors.push({
      field: "quote",
      message: "Lore / description must be between 20 and 500 characters.",
    });
  }

  const status = typeof body.status === "string" ? body.status.trim().toUpperCase() : "VILLAIN";
  if (!ALLOWED_STATUSES.has(status)) {
    errors.push({
      field: "status",
      message: "Status must be VILLAIN, MID, or FINAL.",
    });
  }

  const tags = Array.isArray(body.tags)
    ? [...new Set(body.tags.filter((t) => typeof t === "string" && t.trim()).map((t) => t.trim()))].slice(0, 12)
    : [];

  const tapeColor = typeof body.tapeColor === "string" ? body.tapeColor.trim().toLowerCase() : "lime";
  if (!ALLOWED_TAPE_COLORS.has(tapeColor)) {
    errors.push({
      field: "tapeColor",
      message: "Select a valid washi tape color.",
    });
  }

  const tapeText = typeof body.tapeText === "string" ? body.tapeText.trim() : "";
  if (tapeText.length > 40) {
    errors.push({
      field: "tapeText",
      message: "Washi tape text cannot exceed 40 characters.",
    });
  }

  const rawApproaches = Array.isArray(body.approachArr) ? body.approachArr : [];
  if (rawApproaches.length === 0) {
    errors.push({
      field: "approachArr",
      message: "At least one approach is required.",
    });
  }

  const approachArr = rawApproaches.map((item, idx) => {
    const tabName = typeof item?.tabName === "string" ? item.tabName.trim() : `ERA 0${idx + 1}`;
    const name = typeof item?.name === "string" ? item.name.trim() : "";
    const language = typeof item?.language === "string" ? item.language.trim().toLowerCase() : "python";
    const code = typeof item?.code === "string" ? item.code : "";

    if (!tabName || tabName.length < 3 || tabName.length > 60) {
      errors.push({
        field: `approachArr.${idx}.tabName`,
        message: `Approach ${idx + 1} tab name must be between 3 and 60 characters.`,
      });
    }
    if (!name || name.length < 3 || name.length > 120) {
      errors.push({
        field: `approachArr.${idx}.name`,
        message: `Approach ${idx + 1} name must be between 3 and 120 characters.`,
      });
    }
    if (!ALLOWED_LANGUAGES.has(language)) {
      errors.push({
        field: `approachArr.${idx}.language`,
        message: `Approach ${idx + 1} has an unsupported language.`,
      });
    }

    return {
      tabName,
      name,
      language,
      code,
    };
  });

  if (errors.length > 0) {
    return next(new ApiError(400, errors[0].message, errors, "VALIDATION_ERROR"));
  }

  req.validatedBody = {
    title,
    quote,
    status,
    tags,
    tapeColor,
    tapeText,
    approachArr,
  };
  return next();
};
