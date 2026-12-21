import apiClient from "../../../shared/api/apiClient";

export const fetchLearnProgressApi = async () => {
  const { data } = await apiClient.get("/learn/progress");
  return data?.data || { completedLessons: [], bookmarkedLessons: [] };
};

export const syncLearnProgressApi = async ({
  completedLessons = [],
  bookmarkedLessons = [],
}) => {
  const { data } = await apiClient.post("/learn/progress/sync", {
    completedLessons,
    bookmarkedLessons,
  });
  return data?.data || { completedLessons: [], bookmarkedLessons: [] };
};

export const setLessonBookmarkApi = async (lessonId, bookmarked) => {
  const { data } = await apiClient.put(`/learn/bookmarks/${lessonId}`, {
    bookmarked,
  });
  return data?.data || { completedLessons: [], bookmarkedLessons: [] };
};

export const setLessonCompletionApi = async (lessonId, completed = true) => {
  const { data } = await apiClient.put(`/learn/completions/${lessonId}`, {
    completed,
  });
  return data?.data || { completedLessons: [], bookmarkedLessons: [] };
};
