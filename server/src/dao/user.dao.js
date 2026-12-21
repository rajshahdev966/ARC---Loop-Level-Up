import userModel from "../models/user.model.js";

export const findUserByEmail = (email) =>
  userModel.findOne({ email: String(email).trim().toLowerCase() });

export const findUserByHandle = (handle) =>
  userModel.findOne({ handle: String(handle).trim() });

export const findUserByIdentifier = ({ mode, identifier, includePassword = false }) => {
  const trimmed = String(identifier).trim();
  const query =
    mode === "email"
      ? findUserByEmail(trimmed)
      : findUserByHandle(trimmed.startsWith("@") ? trimmed : `@${trimmed}`);
  if (includePassword) {
    query.select("+passwordHash");
  }
  return query;
};

export const findUserById = (userId, { includeSecrets = false } = {}) => {
  const query = userModel.findById(userId);
  if (!includeSecrets) {
    query.select("-passwordHash -refreshToken");
  }
  return query;
};

export const createUser = ({ handle, email, archetype, passwordHash }) =>
  userModel.create({
    handle,
    email: String(email).trim().toLowerCase(),
    archetype,
    passwordHash,
    isProfileComplete: true,
  });

export const completeUserProfile = (userId, { handle, archetype }) =>
  userModel
    .findByIdAndUpdate(
      userId,
      {
        handle,
        archetype,
        isProfileComplete: true,
      },
      { new: true, runValidators: true },
    )
    .select("-passwordHash -refreshToken");

export const updateUserRefreshToken = (userId, refreshTokenHash) =>
  userModel.findByIdAndUpdate(
    userId,
    { refreshToken: refreshTokenHash },
    { new: true },
  );

export const clearUserRefreshToken = (userId) =>
  userModel.findByIdAndUpdate(
    userId,
    { refreshToken: null },
    { new: true },
  );
