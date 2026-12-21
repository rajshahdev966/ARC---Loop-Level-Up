import ApiError from "../utils/ApiError.js";

const HANDLE_REGEX = /^@[a-zA-Z0-9_]+$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_ARCHETYPES = new Set([
  "O(1) Whisperer",
  "LeetCode Cooker",
  "Recursion Friend",
  "Leak Mechanic",
  "DP Table Tactician",
  "Hash Map Menace",
  "Heap Hype Beast",
  "Backtracking Bestie",
  "Greedy Algorithm Gremlin",
  "Edge Case Enforcer",
  "Big O Believer",
  "Debugging Dweller",
]);

export const validatePasswordStrength = (password) => {
  const issues = [];
  if (typeof password !== "string" || password.length < 8) {
    issues.push("at least 8 characters");
  }
  if (!/[A-Z]/.test(password || "")) {
    issues.push("one uppercase letter");
  }
  if (!/[a-z]/.test(password || "")) {
    issues.push("one lowercase letter");
  }
  if (!/[0-9]/.test(password || "")) {
    issues.push("one number");
  }
  return issues;
};

export const validateRegister = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const errors = [];

  const rawHandle = typeof body.handle === "string" ? body.handle.trim() : "";
  const normalizedHandle = rawHandle
    ? rawHandle.startsWith("@")
      ? rawHandle
      : `@${rawHandle}`
    : "";

  if (!normalizedHandle || normalizedHandle.length < 3 || normalizedHandle.length > 30) {
    errors.push({
      field: "handle",
      message: "Handle must be between 3 and 30 characters (including @).",
    });
  } else if (!HANDLE_REGEX.test(normalizedHandle)) {
    errors.push({
      field: "handle",
      message: "Handle may only contain letters, numbers, and underscores after @.",
    });
  }

  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  if (!email || !EMAIL_REGEX.test(email)) {
    errors.push({
      field: "email",
      message: "Enter a valid email address.",
    });
  }

  const archetype = typeof body.archetype === "string" ? body.archetype.trim() : "";
  if (!archetype || !ALLOWED_ARCHETYPES.has(archetype)) {
    errors.push({
      field: "archetype",
      message: "Select a valid Dev Archetype badge.",
    });
  }

  const password = typeof body.password === "string" ? body.password : "";
  const passwordIssues = validatePasswordStrength(password);
  if (passwordIssues.length > 0) {
    errors.push({
      field: "password",
      message: `Password must include ${passwordIssues.join(", ")}.`,
    });
  }

  if (errors.length > 0) {
    return next(new ApiError(400, errors[0].message, errors, "VALIDATION_ERROR"));
  }

  req.validatedBody = {
    handle: normalizedHandle,
    email,
    archetype,
    password,
  };
  return next();
};

export const validateLogin = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const errors = [];

  const mode = body.mode === "email" ? "email" : "handle";
  const identifier = typeof body.identifier === "string" ? body.identifier.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!identifier) {
    errors.push({
      field: "identifier",
      message: mode === "email" ? "Email address is required." : "@Handle is required.",
    });
  } else if (mode === "email" && !EMAIL_REGEX.test(identifier)) {
    errors.push({
      field: "identifier",
      message: "Enter a valid email address.",
    });
  } else if (mode === "handle") {
    const normalized = identifier.startsWith("@") ? identifier : `@${identifier}`;
    if (!HANDLE_REGEX.test(normalized)) {
      errors.push({
        field: "identifier",
        message: "Handle may only contain letters, numbers, and underscores.",
      });
    }
  }

  if (!password) {
    errors.push({
      field: "password",
      message: "Password is required.",
    });
  }

  if (errors.length > 0) {
    return next(new ApiError(400, errors[0].message, errors, "VALIDATION_ERROR"));
  }

  req.validatedBody = {
    mode,
    identifier,
    password,
    remember: body.remember !== false,
  };
  return next();
};

export const validateCompleteProfile = (req, _res, next) => {
  const body = req.body && typeof req.body === "object" ? req.body : {};
  const errors = [];

  const rawHandle = typeof body.handle === "string" ? body.handle.trim() : "";
  const normalizedHandle = rawHandle
    ? rawHandle.startsWith("@")
      ? rawHandle
      : `@${rawHandle}`
    : "";

  if (!normalizedHandle || normalizedHandle.length < 3 || normalizedHandle.length > 30) {
    errors.push({
      field: "handle",
      message: "Handle must be between 3 and 30 characters (including @).",
    });
  } else if (!HANDLE_REGEX.test(normalizedHandle)) {
    errors.push({
      field: "handle",
      message: "Handle may only contain letters, numbers, and underscores after @.",
    });
  }

  const archetype = typeof body.archetype === "string" ? body.archetype.trim() : "";
  if (!archetype || !ALLOWED_ARCHETYPES.has(archetype)) {
    errors.push({
      field: "archetype",
      message: "Select a valid Dev Archetype badge.",
    });
  }

  if (errors.length > 0) {
    return next(new ApiError(400, errors[0].message, errors, "VALIDATION_ERROR"));
  }

  req.validatedBody = {
    handle: normalizedHandle,
    archetype,
  };
  return next();
};
