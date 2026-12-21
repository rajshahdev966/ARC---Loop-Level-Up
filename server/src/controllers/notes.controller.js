import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  createNoteForUser,
  deleteNoteById,
  findNoteById,
  getPaginatedNotes,
  updateNoteById,
} from "../dao/notes.dao.js";

const assertNoteOwnership = async (noteId, userId) => {
  const note = await findNoteById(noteId);
  if (!note) {
    throw new ApiError(404, "Sticky note not found.", [], "NOTE_NOT_FOUND");
  }
  if (note.user.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "You do not have permission to access or modify this sticky note.",
      [],
      "FORBIDDEN_NOTE_ACCESS",
    );
  }
  return note;
};

export const getNotes = asyncHandler(async (req, res) => {
  const result = await getPaginatedNotes({
    userId: req.userId,
    ...req.validatedQuery,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, result, "Sticky notes fetched successfully."));
});

export const getNoteById = asyncHandler(async (req, res) => {
  const note = await assertNoteOwnership(req.params.id, req.userId);
  return res
    .status(200)
    .json(new ApiResponse(200, { note }, "Sticky note fetched successfully."));
});

export const createNote = asyncHandler(async (req, res) => {
  const note = await createNoteForUser(req.userId, req.validatedBody);
  return res
    .status(201)
    .json(new ApiResponse(201, { note }, "Sticky note pinned onto your wall."));
});

export const updateNote = asyncHandler(async (req, res) => {
  await assertNoteOwnership(req.params.id, req.userId);
  const updatedNote = await updateNoteById(req.params.id, req.validatedBody);

  return res
    .status(200)
    .json(new ApiResponse(200, { note: updatedNote }, "Sticky note updated successfully."));
});

export const deleteNote = asyncHandler(async (req, res) => {
  await assertNoteOwnership(req.params.id, req.userId);
  await deleteNoteById(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, { id: req.params.id }, "Sticky note deleted successfully."));
});
