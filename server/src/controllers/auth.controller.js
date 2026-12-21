import bcrypt from "bcryptjs";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { ENV } from "../config/env.js";
import {
  clearUserRefreshToken,
  completeUserProfile,
  createUser,
  findUserByEmail,
  findUserByHandle,
  findUserById,
  findUserByIdentifier,
  updateUserRefreshToken,
} from "../dao/user.dao.js";
import {
  deleteRefreshTokenCache,
  getRefreshTokenCache,
  setRefreshTokenCache,
} from "../config/tokenCache.js";
import {
  generateAccessToken,
  generateRefreshToken,
  hashToken,
  verifyRefreshToken,
} from "../utils/token.utils.js";

const cookieBaseOptions = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: ENV.NODE_ENV === "production",
  path: "/",
});

const serializeUser = (user) => ({
  id: String(user._id),
  handle: user.handle || null,
  email: user.email,
  archetype: user.archetype,
  isProfileComplete: Boolean(user.isProfileComplete),
});

export const issueAndPersistTokens = async (res, userId) => {
  const accessToken = generateAccessToken(userId);
  const refreshToken = generateRefreshToken(userId);
  const refreshTokenHash = hashToken(refreshToken);

  await updateUserRefreshToken(userId, refreshTokenHash);
  setRefreshTokenCache(userId, refreshTokenHash);

  // Store refresh token strictly as an httpOnly session cookie (access token is returned in JSON only)
  res.cookie("arc_refresh_token", refreshToken, cookieBaseOptions());

  return { accessToken };
};

export const register = asyncHandler(async (req, res) => {
  const { handle, email, archetype, password } = req.validatedBody;

  const [existingEmail, existingHandle] = await Promise.all([
    findUserByEmail(email),
    findUserByHandle(handle),
  ]);

  if (existingEmail) {
    throw new ApiError(
      409,
      "Email is already registered.",
      [{ field: "email", message: "Email is already registered." }],
      "DUPLICATE_EMAIL",
    );
  }

  if (existingHandle) {
    throw new ApiError(
      409,
      "Dev handle is already claimed.",
      [{ field: "handle", message: "Dev handle is already claimed." }],
      "DUPLICATE_HANDLE",
    );
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await createUser({ handle, email, archetype, passwordHash });

  const { accessToken } = await issueAndPersistTokens(res, user._id);

  return res.status(201).json(
    new ApiResponse(
      201,
      { user: serializeUser(user), accessToken },
      "Account registered successfully.",
    ),
  );
});

export const login = asyncHandler(async (req, res) => {
  const { mode, identifier, password } = req.validatedBody;

  const user = await findUserByIdentifier({ mode, identifier, includePassword: true });
  if (!user) {
    throw new ApiError(
      401,
      "Invalid credentials.",
      [{ field: "identifier", message: "No account matches that handle or email." }],
      "INVALID_CREDENTIALS",
    );
  }

  if (!user.passwordHash) {
    throw new ApiError(
      400,
      "This account uses Google Sign-In. Please continue with Google.",
      [{ field: "identifier", message: "Use Google Sign-In for this account." }],
      "GOOGLE_ACCOUNT_ONLY",
    );
  }

  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) {
    throw new ApiError(
      401,
      "Invalid credentials.",
      [{ field: "password", message: "Incorrect password." }],
      "INVALID_CREDENTIALS",
    );
  }

  const { accessToken } = await issueAndPersistTokens(res, user._id);

  return res.status(200).json(
    new ApiResponse(
      200,
      { user: serializeUser(user), accessToken },
      "Login successful.",
    ),
  );
});

export const refresh = asyncHandler(async (req, res) => {
  const rawRefreshToken = req.cookies?.arc_refresh_token;

  if (!rawRefreshToken) {
    throw new ApiError(401, "Refresh token missing.", [], "REFRESH_TOKEN_MISSING");
  }

  let payload;
  try {
    payload = verifyRefreshToken(rawRefreshToken);
  } catch {
    throw new ApiError(401, "Invalid or expired refresh token.", [], "INVALID_REFRESH_TOKEN");
  }

  const userId = payload?.userId;
  if (!userId) {
    throw new ApiError(401, "Invalid refresh token payload.", [], "INVALID_REFRESH_TOKEN");
  }

  const incomingHash = hashToken(rawRefreshToken);
  let cachedHash = getRefreshTokenCache(userId);

  const user = await findUserById(userId, { includeSecrets: true });
  if (!user || !user.refreshToken) {
    deleteRefreshTokenCache(userId);
    throw new ApiError(401, "Session revoked or not found.", [], "SESSION_REVOKED");
  }

  // Validate against cache first, then fallback to DB & re-warm cache
  if (cachedHash) {
    if (cachedHash !== incomingHash || user.refreshToken !== incomingHash) {
      deleteRefreshTokenCache(userId);
      throw new ApiError(401, "Refresh token mismatch.", [], "INVALID_REFRESH_TOKEN");
    }
  } else {
    if (user.refreshToken !== incomingHash) {
      throw new ApiError(401, "Refresh token mismatch.", [], "INVALID_REFRESH_TOKEN");
    }
    setRefreshTokenCache(userId, user.refreshToken);
  }

  const { accessToken } = await issueAndPersistTokens(res, user._id);

  return res.status(200).json(
    new ApiResponse(
      200,
      { user: serializeUser(user), accessToken },
      "Session refreshed.",
    ),
  );
});

export const logout = asyncHandler(async (req, res) => {
  const rawRefreshToken = req.cookies?.arc_refresh_token;

  if (rawRefreshToken) {
    try {
      const payload = verifyRefreshToken(rawRefreshToken);
      if (payload?.userId) {
        await clearUserRefreshToken(payload.userId);
        deleteRefreshTokenCache(payload.userId);
      }
    } catch {
      // Ignore expired/invalid token on logout; still clear cookies
    }
  }

  if (req.userId) {
    await clearUserRefreshToken(req.userId);
    deleteRefreshTokenCache(req.userId);
  }

  res.clearCookie("arc_refresh_token", cookieBaseOptions());

  return res.status(200).json(new ApiResponse(200, null, "Logged out successfully."));
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  const user = await findUserById(req.userId);
  if (!user) {
    throw new ApiError(404, "User not found.", [], "USER_NOT_FOUND");
  }

  return res.status(200).json(
    new ApiResponse(200, { user: serializeUser(user) }, "Session active."),
  );
});

export const completeProfile = asyncHandler(async (req, res) => {
  const { handle, archetype } = req.validatedBody;

  const existingHandle = await findUserByHandle(handle);
  if (existingHandle && String(existingHandle._id) !== String(req.userId)) {
    throw new ApiError(
      409,
      "Dev handle is already claimed.",
      [{ field: "handle", message: "Dev handle is already claimed." }],
      "DUPLICATE_HANDLE",
    );
  }

  const updatedUser = await completeUserProfile(req.userId, {
    handle,
    archetype,
  });

  if (!updatedUser) {
    throw new ApiError(404, "User not found.", [], "USER_NOT_FOUND");
  }

  return res.status(200).json(
    new ApiResponse(
      200,
      { user: serializeUser(updatedUser) },
      "Profile completed successfully.",
    ),
  );
});
