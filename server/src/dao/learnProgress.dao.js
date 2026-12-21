import learnProgressModel from "../models/learnProgress.model.js";

const PROGRESS_PROJECTION = {
  _id: 0,
  completedLessons: 1,
  bookmarkedLessons: 1,
  completedChapters: 1,
  lastVisitedLesson: 1,
  updatedAt: 1,
};

export const findLearnProgressByUser = async (userId) => {
  const doc = await learnProgressModel
    .findOne({ user: userId }, PROGRESS_PROJECTION)
    .lean();

  if (!doc) {
    return {
      completedLessons: [],
      bookmarkedLessons: [],
      completedChapters: [],
      lastVisitedLesson: null,
      updatedAt: null,
    };
  }

  return doc;
};

export const setLessonBookmarkState = async (userId, lessonId, bookmarked) => {
  const updateOp = bookmarked
    ? { $addToSet: { bookmarkedLessons: lessonId } }
    : { $pull: { bookmarkedLessons: lessonId } };

  return learnProgressModel
    .findOneAndUpdate(
      { user: userId },
      {
        ...updateOp,
        $setOnInsert: { user: userId, schemaVersion: 1 },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        projection: PROGRESS_PROJECTION,
      },
    )
    .lean();
};

export const setLessonCompletionState = async (userId, lessonId, completed = true) => {
  const updateOp = completed
    ? { $addToSet: { completedLessons: lessonId } }
    : { $pull: { completedLessons: lessonId } };

  return learnProgressModel
    .findOneAndUpdate(
      { user: userId },
      {
        ...updateOp,
        $setOnInsert: { user: userId, schemaVersion: 1 },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        projection: PROGRESS_PROJECTION,
      },
    )
    .lean();
};

export const syncLearnProgressForUser = async (
  userId,
  { completedLessons = [], bookmarkedLessons = [] },
) => {
  const addToSet = {};
  if (completedLessons.length > 0) {
    addToSet.completedLessons = { $each: completedLessons };
  }
  if (bookmarkedLessons.length > 0) {
    addToSet.bookmarkedLessons = { $each: bookmarkedLessons };
  }

  if (Object.keys(addToSet).length === 0) {
    return findLearnProgressByUser(userId);
  }

  return learnProgressModel
    .findOneAndUpdate(
      { user: userId },
      {
        $addToSet: addToSet,
        $setOnInsert: { user: userId, schemaVersion: 1 },
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        projection: PROGRESS_PROJECTION,
      },
    )
    .lean();
};
