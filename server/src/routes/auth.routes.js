import { Router } from "express";
import {
  completeProfile,
  getCurrentUser,
  issueAndPersistTokens,
  login,
  logout,
  refresh,
  register,
} from "../controllers/auth.controller.js";
import requireAuth from "../middlewares/auth.middleware.js";
import {
  validateCompleteProfile,
  validateLogin,
  validateRegister,
} from "../validators/auth.validator.js";
// import passport from "../config/passport.js";
// import { ENV } from "../config/env.js";
// import { generateRefreshToken } from "../utils/token.utils.js";

const authRouter = Router();

/**
 * @METHOD POST
 * @ROUTE /api/auth/register
 * @DESC Register a new user
 * @ACCESS Public
 */

authRouter.post("/register", validateRegister, register);

/**
 * @METHOD POST
 * @ROUTE /api/auth/login
 * @DESC Login a user
 * @ACCESS Public
 */

authRouter.post("/login", validateLogin, login);

/**
 * @METHOD POST
 * @ROUTE /api/auth/refresh
 * @DESC Refresh access token
 * @ACCESS Public
 */

authRouter.post("/refresh", refresh);

/**
 * @METHOD POST
 * @ROUTE /api/auth/logout
 * @DESC Logout a user
 * @ACCESS Private
 */

authRouter.post("/logout", logout);

/**
 * @METHOD GET
 * @ROUTE /api/auth/me
 * @DESC Get current user
 * @ACCESS Private
 */

authRouter.get("/me", requireAuth, getCurrentUser);

/**
 * @METHOD PATCH
 * @ROUTE /api/auth/complete-profile
 * @DESC Complete profile with unique handle and archetype for OAuth users
 * @ACCESS Private
 */

authRouter.patch("/complete-profile", requireAuth, validateCompleteProfile, completeProfile);

/**
 * @METHOD GET
 * @ROUTE /api/auth/google
 * @DESC Google OAuth login
 * @ACCESS Public
 */

// authRouter.get("/google",
//   passport.authenticate("google", {
//     scope: ["profile", "email"],
//     prompt: "select_account",
//     session: false
//   })
// );


/**
 * @METHOD GET
 * @ROUTE /api/auth/google/callback
 * @DESC Google OAuth callback
 * @ACCESS Public
 */

// authRouter.get("/google/callback",
//   passport.authenticate("google", {
//     session: false,
//     failureRedirect: `${ENV.CLIENT_URL}/login?error=google`
//   }),
//   async (req, res) => {
//     console.log("Google OAuth callback successful. User:", req.user);
//     await issueAndPersistTokens(res, req.user._id)
//
//     if (req.user.isProfileComplete) {
//       return res.redirect(`${ENV.CLIENT_URL}/main`);
//     }
//
//     return res.redirect(`${ENV.CLIENT_URL}/complete-profile`);
//   })

export default authRouter;

