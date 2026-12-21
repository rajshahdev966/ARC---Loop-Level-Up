import { ENV, validateEnv } from "./src/config/env.js";
import connectDB from "./src/config/db.js";
import app from "./src/app.js";

const startServer = async () => {
  validateEnv();
  await connectDB();

  app.listen(ENV.PORT, "0.0.0.0", () => {
    console.log(`ARC server listening on port ${ENV.PORT}`);
  });
};

startServer();
