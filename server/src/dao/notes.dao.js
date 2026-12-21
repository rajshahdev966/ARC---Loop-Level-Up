import mongoose from "mongoose";
import notesModel from "../models/notes.model.js";

export const getPaginatedNotes = async ({
  userId,
  page = 1,
  limit = 9,
  type = "ALL",
}) => {
  const userObjectId = new mongoose.Types.ObjectId(userId);
  const matchStage = { user: userObjectId };

  if (type && type !== "ALL") {
    matchStage.type = type;
  }

  const skip = (page - 1) * limit;

  const pipeline = [
    { $match: matchStage },
    { $sort: { createdAt: -1, _id: -1 } },
    {
      $facet: {
        items: [
          { $skip: skip },
          { $limit: limit },
          {
            $project: {
              _id: 1,
              user: 1,
              type: 1,
              badgeText: 1,
              bgFront: 1,
              language: 1,
              quote: 1,
              title: 1,
              codeSnippet: 1,
              tilt: 1,
              createdAt: 1,
              updatedAt: 1,
            },
          },
        ],
        meta: [{ $count: "total" }],
      },
    },
  ];

  const [aggResult, totalAll] = await Promise.all([
    notesModel.aggregate(pipeline),
    notesModel.countDocuments({ user: userObjectId }),
  ]);

  const items = aggResult?.[0]?.items || [];
  const totalItems = aggResult?.[0]?.meta?.[0]?.total || 0;
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));

  return {
    items,
    pagination: {
      page,
      limit,
      totalItems,
      totalAll,
      totalPages,
      hasNextPage: page < totalPages,
      hasPrevPage: page > 1,
    },
  };
};

export const findNoteById = (noteId) => notesModel.findById(noteId);

export const createNoteForUser = (userId, payload) =>
  notesModel.create({
    ...payload,
    user: userId,
  });

export const updateNoteById = (noteId, payload) =>
  notesModel.findByIdAndUpdate(noteId, payload, {
    new: true,
    runValidators: true,
  });

export const deleteNoteById = (noteId) => notesModel.findByIdAndDelete(noteId);
