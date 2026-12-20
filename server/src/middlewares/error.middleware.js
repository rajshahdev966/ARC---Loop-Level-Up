import ApiError from "../utils/ApiError.js";
import { ENV } from "../config/env.js";

export const notFoundHandler = (req, _res, next) => {
  next(new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`, [], "NOT_FOUND"));
};

export const errorHandler = (err, _req, res, _next) => {
  let statusCode = err?.statusCode || 500;
  let code = err?.code || "INTERNAL_SERVER_ERROR";
  let message = err?.message || "Something went wrong on the server.";
  let errors = Array.isArray(err?.errors) ? err.errors : [];

  // Mongoose validation error
  if (err?.name === "ValidationError") {
    statusCode = 400;
    code = "VALIDATION_ERROR";
    errors = Object.entries(err.errors || {}).map(([field, detail]) => ({
      field,
      message: detail.message,
    }));
    message = errors[0]?.message || "Validation failed.";
  }

  // Mongoose duplicate key error (E11000)
  if (err?.code === 11000) {
    statusCode = 409;
    code = "DUPLICATE_RESOURCE";
    const field = Object.keys(err.keyPattern || err.keyValue || {})[0] || "field";
    const label = field === "handle" ? "Dev handle" : field === "email" ? "Email" : field;
    message = `${label} is already registered.`;
    errors = [{ field, message }];
  }

  // JWT errors
  if (err?.name === "JsonWebTokenError") {
    statusCode = 401;
    code = "INVALID_TOKEN";
    message = "Invalid authentication token.";
  } else if (err?.name === "TokenExpiredError") {
    statusCode = 401;
    code = "TOKEN_EXPIRED";
    message = "Authentication token expired.";
  }

  const payload = {
    success: false,
    statusCode,
    code,
    message,
    errors,
  };

  if (ENV.NODE_ENV === "development" && err?.stack && statusCode >= 500) {
    payload.stack = err.stack;
  }

  return res.status(statusCode).json(payload);
};
