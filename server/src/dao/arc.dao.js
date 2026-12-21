import mongoose from "mongoose";
import arcModel from "../models/arc.model.js";

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getPaginatedArcs = async ({
  userId,
  page = 1,
  limit = 9,
  status = "ALL",
  topic = "",
  search = "",
}) => {
  const userObjectId = new mongoose.Types.ObjectId(userId);
  const matchStage = { user: userObjectId };

  if (status && status !== "ALL") {
    matchStage.status = status;
  }

  if (topic) {
    matchStage.tags = topic;
  }

  if (search) {
    const safeRegex = new RegExp(escapeRegex(search), "i");
    matchStage.$or = [{ title: safeRegex }, { quote: safeRegex }];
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
              title: 1,
              quote: 1,
              status: 1,
              tags: 1,
              tapeColor: 1,
              tapeText: 1,
              approachArr: 1,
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
    arcModel.aggregate(pipeline),
    arcModel.countDocuments({ user: userObjectId }),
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

export const findArcById = (arcId) => arcModel.findById(arcId);

export const createArcForUser = (userId, payload) =>
  arcModel.create({
    ...payload,
    user: userId,
  });

export const updateArcById = (arcId, payload) =>
  arcModel.findByIdAndUpdate(arcId, payload, {
    new: true,
    runValidators: true,
  });

export const deleteArcById = (arcId) => arcModel.findByIdAndDelete(arcId);
