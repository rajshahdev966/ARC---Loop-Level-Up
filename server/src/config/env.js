import { config } from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

config({ path: path.resolve(__dirname, "../.env") });

export const ENV = {
  PORT: Number(process.env.PORT) || 5000,
  MONGO_URI: process.env.MONGO_URI || "",
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET || "",
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET || "",
  // GOOGLE_CLIENT_ID: process.env.GOOGLE_CLIENT_ID || "",
  // GOOGLE_CLIENT_SECRET: process.env.GOOGLE_CLIENT_SECRET || "",
  // GOOGLE_CALLBACK_URL: process.env.GOOGLE_CALLBACK_URL || "",
  CLIENT_URL: process.env.CLIENT_URL || "",
  NODE_ENV: process.env.NODE_ENV || "development",
};

export const validateEnv = () => {
  const missing = [
    "MONGO_URI",
    "ACCESS_TOKEN_SECRET",
    "REFRESH_TOKEN_SECRET",
    // "GOOGLE_CLIENT_ID",
    // "GOOGLE_CLIENT_SECRET",
    "CLIENT_URL",
    // "GOOGLE_CALLBACK_URL",
  ].filter(
    (key) => !ENV[key],
  );
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
};
