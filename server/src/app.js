import express from "express";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.routes.js";
import arcRouter from "./routes/arc.routes.js";
import notesRouter from "./routes/notes.routes.js";
import learnRouter from "./routes/learn.routes.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";
// import passport from "./config/passport.js";
import cors from "cors";
import { ENV } from "./config/env.js";


const app = express();

app.use(cors({
  origin: ENV.CLIENT_URL,
  credentials: true,
}));
app.use(express.json({ limit: "16kb" }));
app.use(cookieParser());
// app.use(passport.initialize());

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, message: "ARC server healthy" });
});

app.use("/api/auth", authRouter);
app.use("/api/arcs", arcRouter);
app.use("/api/notes", notesRouter);
app.use("/api/learn", learnRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
