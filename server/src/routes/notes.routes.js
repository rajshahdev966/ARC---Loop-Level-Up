import { Router } from "express";
import {
  createNote,
  deleteNote,
  getNoteById,
  getNotes,
  updateNote,
} from "../controllers/notes.controller.js";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  validateNoteIdParam,
  validateNotePayload,
  validateNoteQuery,
} from "../validators/notes.validator.js";

const notesRouter = Router();

// All Sticky Wall endpoints require an authenticated user
notesRouter.use(requireAuth);

/**
 * @METHOD GET
 * @ROUTE /api/notes
 * @DESC Get paginated sticky notes for the authenticated user via aggregation pipeline
 * @ACCESS Private
 */
notesRouter.get("/", validateNoteQuery, getNotes);

/**
 * @METHOD GET
 * @ROUTE /api/notes/:id
 * @DESC Get a single sticky note owned by the authenticated user
 * @ACCESS Private
 */
notesRouter.get("/:id", validateNoteIdParam, getNoteById);

/**
 * @METHOD POST
 * @ROUTE /api/notes
 * @DESC Create and pin a new sticky note for the authenticated user
 * @ACCESS Private
 */
notesRouter.post("/", validateNotePayload, createNote);

/**
 * @METHOD PATCH
 * @ROUTE /api/notes/:id
 * @DESC Update an existing sticky note owned by the authenticated user
 * @ACCESS Private
 */
notesRouter.patch("/:id", validateNoteIdParam, validateNotePayload, updateNote);

/**
 * @METHOD DELETE
 * @ROUTE /api/notes/:id
 * @DESC Delete a sticky note owned by the authenticated user
 * @ACCESS Private
 */
notesRouter.delete("/:id", validateNoteIdParam, deleteNote);

export default notesRouter;
