import express from "express";
import authRouter from "./routes/auth.routes.js";
import { errorHandler, notFoundHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, message: "ARC server healthy" });
});

app.use("/api/auth", authRouter);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
