import userModel from "../models/user.model.js";

export const findUserByEmail = (email) =>
  userModel.findOne({ email: String(email).trim().toLowerCase() });

export const findUserByHandle = (handle) =>
  userModel.findOne({ handle: String(handle).trim() });

export const findUserByIdentifier = ({ mode, identifier }) => {
  const trimmed = String(identifier).trim();
  if (mode === "email") {
    return findUserByEmail(trimmed);
  }
  const normalizedHandle = trimmed.startsWith("@") ? trimmed : `@${trimmed}`;
  return findUserByHandle(normalizedHandle);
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
  });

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
