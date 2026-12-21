import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import {
  createArcForUser,
  deleteArcById,
  findArcById,
  getPaginatedArcs,
  updateArcById,
} from "../dao/arc.dao.js";

const assertArcOwnership = async (arcId, userId) => {
  const arc = await findArcById(arcId);
  if (!arc) {
    throw new ApiError(404, "Arc not found.", [], "ARC_NOT_FOUND");
  }
  if (arc.user.toString() !== userId.toString()) {
    throw new ApiError(
      403,
      "You do not have permission to access or modify this arc.",
      [],
      "FORBIDDEN_ARC_ACCESS",
    );
  }
  return arc;
};

export const getArcs = asyncHandler(async (req, res) => {
  const result = await getPaginatedArcs({
    userId: req.userId,
    ...req.validatedQuery,
  });

  return res
    .status(200)
    .json(new ApiResponse(200, result, "Vision board arcs fetched successfully."));
});

export const getArcById = asyncHandler(async (req, res) => {
  const arc = await assertArcOwnership(req.params.id, req.userId);
  return res
    .status(200)
    .json(new ApiResponse(200, { arc }, "Vision board arc fetched successfully."));
});

export const createArc = asyncHandler(async (req, res) => {
  const arc = await createArcForUser(req.userId, req.validatedBody);
  return res
    .status(201)
    .json(new ApiResponse(201, { arc }, "Arc pinned to your Vision Board."));
});

export const updateArc = asyncHandler(async (req, res) => {
  await assertArcOwnership(req.params.id, req.userId);
  const updatedArc = await updateArcById(req.params.id, req.validatedBody);

  return res
    .status(200)
    .json(new ApiResponse(200, { arc: updatedArc }, "Arc updated successfully."));
});

export const deleteArc = asyncHandler(async (req, res) => {
  await assertArcOwnership(req.params.id, req.userId);
  await deleteArcById(req.params.id);

  return res
    .status(200)
    .json(new ApiResponse(200, { id: req.params.id }, "Arc deleted successfully."));
});
