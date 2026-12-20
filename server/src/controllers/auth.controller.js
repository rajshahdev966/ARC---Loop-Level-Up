import bcrypt from "bcryptjs";
import ApiError from "../utils/ApiError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { ENV } from "../config/env.js";
import {
  clearUserRefreshToken,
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
  parseCookies,
  verifyRefreshToken,
} from "../utils/token.utils.js";

const ACCESS_COOKIE_MAX_AGE = 15 * 60 * 1000;
const REFRESH_COOKIE_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const cookieBaseOptions = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: ENV.NODE_ENV === "production",
  path: "/",
});

const serializeUser = (user) => ({
  id: String(user._id),
  handle: user.handle,
  email: user.email,
  archetype: user.archetype,
});

const issueAndPersistTokens = async (res, userId, { persistCookie = true } = {}) => {
  const accessToken = generateAccessToken(userId);
  const refreshToken = generateRefreshToken(userId);
  const refreshTokenHash = hashToken(refreshToken);

  await updateUserRefreshToken(userId, refreshTokenHash);
  setRefreshTokenCache(userId, refreshTokenHash);

  const base = cookieBaseOptions();
  res.cookie("arc_access_token", accessToken, {
    ...base,
    maxAge: ACCESS_COOKIE_MAX_AGE,
  });

  if (persistCookie) {
    res.cookie("arc_refresh_token", refreshToken, {
      ...base,
      maxAge: REFRESH_COOKIE_MAX_AGE,
    });
  } else {
    // Session cookie (cleared when browser closes)
    res.cookie("arc_refresh_token", refreshToken, base);
  }

  return { accessToken, refreshToken };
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

  const { accessToken } = await issueAndPersistTokens(res, user._id, {
    persistCookie: true,
  });

  return res.status(201).json(
    new ApiResponse(
      201,
      { user: serializeUser(user), accessToken },
      "Account registered successfully.",
    ),
  );
});

export const login = asyncHandler(async (req, res) => {
  const { mode, identifier, password, remember } = req.validatedBody;

  const user = await findUserByIdentifier({ mode, identifier });
  if (!user) {
    throw new ApiError(
      401,
      "Invalid credentials.",
      [{ field: "identifier", message: "No account matches that handle or email." }],
      "INVALID_CREDENTIALS",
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

  const { accessToken } = await issueAndPersistTokens(res, user._id, {
    persistCookie: remember,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      { user: serializeUser(user), accessToken },
      "Login successful.",
    ),
  );
});

export const refresh = asyncHandler(async (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const rawRefreshToken = cookies.arc_refresh_token || req.body?.refreshToken;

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

  const { accessToken } = await issueAndPersistTokens(res, user._id, {
    persistCookie: true,
  });

  return res.status(200).json(
    new ApiResponse(
      200,
      { user: serializeUser(user), accessToken },
      "Session refreshed.",
    ),
  );
});

export const logout = asyncHandler(async (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const rawRefreshToken = cookies.arc_refresh_token || req.body?.refreshToken;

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

  const base = cookieBaseOptions();
  res.clearCookie("arc_access_token", base);
  res.clearCookie("arc_refresh_token", base);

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
