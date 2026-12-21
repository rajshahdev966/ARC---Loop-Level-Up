import asyncHandler from "../utils/asyncHandler.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  findLearnProgressByUser,
  setLessonBookmarkState,
  setLessonCompletionState,
  syncLearnProgressForUser,
} from "../dao/learnProgress.dao.js";

export const getLearnProgress = asyncHandler(async (req, res) => {
  const progress = await findLearnProgressByUser(req.userId);
  return res
    .status(200)
    .json(new ApiResponse(200, progress, "Learn progress fetched successfully."));
});

export const updateLessonBookmark = asyncHandler(async (req, res) => {
  const progress = await setLessonBookmarkState(
    req.userId,
    req.validatedLessonId,
    req.validatedBody.bookmarked,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, progress, "Lesson bookmark updated successfully."));
});

export const updateLessonCompletion = asyncHandler(async (req, res) => {
  const progress = await setLessonCompletionState(
    req.userId,
    req.validatedLessonId,
    req.validatedBody.completed,
  );
  return res
    .status(200)
    .json(new ApiResponse(200, progress, "Lesson completion updated successfully."));
});

export const syncLearnProgress = asyncHandler(async (req, res) => {
  const progress = await syncLearnProgressForUser(req.userId, req.validatedBody);
  return res
    .status(200)
    .json(new ApiResponse(200, progress, "Learn progress synced successfully."));
});
