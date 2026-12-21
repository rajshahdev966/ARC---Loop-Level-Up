import { Router } from "express";
import {
  getLearnProgress,
  syncLearnProgress,
  updateLessonBookmark,
  updateLessonCompletion,
} from "../controllers/learn.controller.js";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  validateBookmarkPayload,
  validateCompletionPayload,
  validateLessonIdParam,
  validateSyncProgressPayload,
} from "../validators/learn.validator.js";

const learnRouter = Router();

// All Learn progress endpoints require an authenticated user
learnRouter.use(requireAuth);

/**
 * @METHOD GET
 * @ROUTE /api/learn/progress
 * @DESC Fetch completed and bookmarked lesson IDs for the authenticated user in one request
 * @ACCESS Private
 */
learnRouter.get("/progress", getLearnProgress);

/**
 * @METHOD POST
 * @ROUTE /api/learn/progress/sync
 * @DESC Merge local lesson completion & bookmark IDs into the user's DB record
 * @ACCESS Private
 */
learnRouter.post("/progress/sync", validateSyncProgressPayload, syncLearnProgress);

/**
 * @METHOD PUT
 * @ROUTE /api/learn/bookmarks/:lessonId
 * @DESC Add or remove a lesson ID in the user's bookmarkedLessons array
 * @ACCESS Private
 */
learnRouter.put(
  "/bookmarks/:lessonId",
  validateLessonIdParam,
  validateBookmarkPayload,
  updateLessonBookmark,
);

/**
 * @METHOD PUT
 * @ROUTE /api/learn/completions/:lessonId
 * @DESC Mark or unmark a lesson ID in the user's completedLessons array
 * @ACCESS Private
 */
learnRouter.put(
  "/completions/:lessonId",
  validateLessonIdParam,
  validateCompletionPayload,
  updateLessonCompletion,
);

export default learnRouter;
