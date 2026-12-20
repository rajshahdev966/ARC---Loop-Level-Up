import ApiError from "../utils/ApiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { parseCookies, verifyAccessToken } from "../utils/token.utils.js";

const requireAuth = asyncHandler(async (req, _res, next) => {
  const authHeader = req.headers.authorization || "";
  const bearerToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7).trim() : "";
  const cookies = parseCookies(req.headers.cookie);
  const token = bearerToken || cookies.arc_access_token;

  if (!token) {
    throw new ApiError(401, "Authentication required.", [], "AUTH_REQUIRED");
  }

  try {
    const payload = verifyAccessToken(token);
    if (!payload?.userId) {
      throw new ApiError(401, "Invalid access token payload.", [], "INVALID_TOKEN");
    }
    req.userId = payload.userId;
    next();
  } catch (err) {
    if (err instanceof ApiError) throw err;
    const isExpired = err?.name === "TokenExpiredError";
    throw new ApiError(
      401,
      isExpired ? "Access token expired." : "Invalid access token.",
      [],
      isExpired ? "ACCESS_TOKEN_EXPIRED" : "INVALID_TOKEN",
    );
  }
});

export default requireAuth;
