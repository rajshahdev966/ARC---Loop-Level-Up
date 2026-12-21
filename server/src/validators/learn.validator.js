import ApiError from "../utils/ApiError.js";

const LESSON_ID_REGEX = /^[a-z0-9][a-z0-9-]{0,79}$/;

const normalizeLessonId = (raw) =>
  typeof raw === "string" ? raw.trim().toLowerCase() : "";

export const validateLessonIdParam = (req, _res, next) => {
  const lessonId = normalizeLessonId(req.params.lessonId);
  if (!lessonId || !LESSON_ID_REGEX.test(lessonId)) {
    return next(
      new ApiError(
        400,
        "Invalid lesson ID format.",
        [{ field: "lessonId", message: "Lesson ID must be a valid slug." }],
        "INVALID_LESSON_ID",
      ),
    );
  }
  req.validatedLessonId = lessonId;
  return next();
};

export const validateBookmarkPayload = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  if (typeof body.bookmarked !== "boolean") {
    return next(
      new ApiError(
        400,
        "Bookmark state must be a boolean.",
        [{ field: "bookmarked", message: "bookmarked must be true or false." }],
        "INVALID_BOOKMARK_PAYLOAD",
      ),
    );
  }
  req.validatedBody = { bookmarked: body.bookmarked };
  return next();
};

export const validateCompletionPayload = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const completed = body.completed === undefined ? true : body.completed;
  if (typeof completed !== "boolean") {
    return next(
      new ApiError(
        400,
        "Completion state must be a boolean.",
        [{ field: "completed", message: "completed must be true or false." }],
        "INVALID_COMPLETION_PAYLOAD",
      ),
    );
  }
  req.validatedBody = { completed };
  return next();
};

export const validateSyncProgressPayload = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};

  const sanitizeList = (list, field) => {
    if (list === undefined) return [];
    if (!Array.isArray(list) || list.length > 500) {
      throw new ApiError(
        400,
        `Invalid ${field} list.`,
        [{ field, message: `${field} must be an array of up to 500 lesson IDs.` }],
        "INVALID_SYNC_PAYLOAD",
      );
    }
    const unique = new Set();
    for (const item of list) {
      const id = normalizeLessonId(item);
      if (id && LESSON_ID_REGEX.test(id)) {
        unique.add(id);
      }
    }
    return Array.from(unique);
  };

  try {
    req.validatedBody = {
      completedLessons: sanitizeList(body.completedLessons, "completedLessons"),
      bookmarkedLessons: sanitizeList(body.bookmarkedLessons, "bookmarkedLessons"),
    };
    return next();
  } catch (err) {
    return next(err);
  }
};
