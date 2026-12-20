import { ENV, validateEnv } from "./src/config/env.js";
import connectDB from "./src/config/db.js";
import app from "./src/app.js";

const startServer = async () => {
  validateEnv();
  await connectDB();

  app.listen(ENV.PORT, () => {
    console.log(`ARC server listening on http://localhost:${ENV.PORT}`);
  });
};

startServer();
