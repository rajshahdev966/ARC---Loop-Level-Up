import apiClient from "../../../shared/api/apiClient";
import noteColors from "../../../shared/constants/noteColors";

const resolveColorMeta = (bgFront) => {
  const match = noteColors.find(
    (c) => c.id === bgFront || c.bgClass === bgFront,
  );
  return match || noteColors[0];
};

export const normalizeNote = (doc) => {
  if (!doc) return null;
  const colorMeta = resolveColorMeta(doc.bgFront);
  return {
    ...doc,
    id: doc._id || doc.id,
    type: doc.type || "W",
    badgeText: doc.badgeText || doc.type || "W",
    bgColorId: colorMeta.id,
    bgFront: colorMeta.bgClass,
    language: doc.language || "cpp",
    quote: doc.quote || "",
    title: doc.title || "",
    codeSnippet: doc.codeSnippet || "",
    tilt: doc.tilt || "rotate-1",
  };
};

export const fetchNotesApi = async ({ page = 1, limit = 9, type = "ALL" }) => {
  const { data } = await apiClient.get("/notes", {
    params: { page, limit, type },
  });

  const payload = data?.data || {};
  return {
    items: (payload.items || []).map(normalizeNote),
    pagination: payload.pagination || {
      page,
      limit,
      totalItems: 0,
      totalAll: 0,
      totalPages: 1,
      hasNextPage: false,
      hasPrevPage: false,
    },
  };
};

export const createNoteApi = async (payload) => {
  const { data } = await apiClient.post("/notes", payload);
  return normalizeNote(data?.data?.note);
};

export const updateNoteApi = async (id, payload) => {
  const { data } = await apiClient.patch(`/notes/${id}`, payload);
  return normalizeNote(data?.data?.note);
};

export const deleteNoteApi = async (id) => {
  const { data } = await apiClient.delete(`/notes/${id}`);
  return data?.data?.id || id;
};
