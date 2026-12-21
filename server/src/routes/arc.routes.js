import { Router } from "express";
import {
  createArc,
  deleteArc,
  getArcById,
  getArcs,
  updateArc,
} from "../controllers/arc.controller.js";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  validateArcIdParam,
  validateArcPayload,
  validateArcQuery,
} from "../validators/arc.validator.js";

const arcRouter = Router();

// All Vision Board endpoints require an authenticated user
arcRouter.use(requireAuth);

/**
 * @METHOD GET
 * @ROUTE /api/arcs
 * @DESC Get paginated vision board arcs for the authenticated user via aggregation pipeline
 * @ACCESS Private
 */
arcRouter.get("/", validateArcQuery, getArcs);

/**
 * @METHOD GET
 * @ROUTE /api/arcs/:id
 * @DESC Get a single vision board arc owned by the authenticated user
 * @ACCESS Private
 */
arcRouter.get("/:id", validateArcIdParam, getArcById);

/**
 * @METHOD POST
 * @ROUTE /api/arcs
 * @DESC Create and pin a new vision board arc for the authenticated user
 * @ACCESS Private
 */
arcRouter.post("/", validateArcPayload, createArc);

/**
 * @METHOD PATCH
 * @ROUTE /api/arcs/:id
 * @DESC Update an existing vision board arc owned by the authenticated user
 * @ACCESS Private
 */
arcRouter.patch("/:id", validateArcIdParam, validateArcPayload, updateArc);

/**
 * @METHOD DELETE
 * @ROUTE /api/arcs/:id
 * @DESC Delete a vision board arc owned by the authenticated user
 * @ACCESS Private
 */
arcRouter.delete("/:id", validateArcIdParam, deleteArc);

export default arcRouter;
