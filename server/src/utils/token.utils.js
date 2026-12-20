import jwt from "jsonwebtoken";
import crypto from "crypto";
import { ENV } from "../config/env.js";

export const generateAccessToken = (userId) =>
  jwt.sign({ userId: String(userId) }, ENV.ACCESS_TOKEN_SECRET, {
    expiresIn: "15m",
  });

export const generateRefreshToken = (userId) =>
  jwt.sign({ userId: String(userId) }, ENV.REFRESH_TOKEN_SECRET, {
    expiresIn: "7d",
  });

export const verifyAccessToken = (token) =>
  jwt.verify(token, ENV.ACCESS_TOKEN_SECRET);

export const verifyRefreshToken = (token) =>
  jwt.verify(token, ENV.REFRESH_TOKEN_SECRET);

export const hashToken = (token) =>
  crypto.createHash("sha256").update(String(token)).digest("hex");

export const parseCookies = (cookieHeader = "") => {
  if (!cookieHeader) return {};
  return cookieHeader.split(";").reduce((acc, part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return acc;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    acc[key] = val;
    return acc;
  }, {});
};
