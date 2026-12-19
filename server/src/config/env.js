require("dotenv").config();

const requiredVariables = [
  "DB_HOST",
  "DB_PORT",
  "DB_NAME",
  "DB_USER",
  "DB_PASSWORD",
  "JWT_SECRET",
];

for (const variable of requiredVariables) {
  if (!process.env[variable]?.trim()) {
    throw new Error(`Missing environment variable: ${variable}`);
  }
}

function positiveInteger(value, name) {
  const parsed = Number(value);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} must be a positive integer.`);
  }
  return parsed;
}

const nodeEnv = process.env.NODE_ENV || "development";
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

if (allowedOrigins.length === 0) {
  throw new Error("CLIENT_URL must contain at least one allowed origin.");
}

for (const origin of allowedOrigins) {
  try {
    new URL(origin);
  } catch {
    throw new Error("CLIENT_URL must contain valid origin URLs.");
  }
}

const env = {
  nodeEnv,
  port: positiveInteger(process.env.PORT || "5000", "PORT"),
  logLevel: process.env.LOG_LEVEL || (nodeEnv === "production" ? "info" : "debug"),

  database: {
    host: process.env.DB_HOST,
    port: positiveInteger(process.env.DB_PORT, "DB_PORT"),
    name: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    maxConnections: positiveInteger(process.env.DB_POOL_MAX || "10", "DB_POOL_MAX"),
    connectionTimeoutMillis: positiveInteger(
      process.env.DB_CONNECTION_TIMEOUT_MS || "5000",
      "DB_CONNECTION_TIMEOUT_MS",
    ),
  },

  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: "1d",
  },

  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
  },

  allowedOrigins,
  requestBodyLimit: process.env.REQUEST_BODY_LIMIT || "1mb",
};

module.exports = env;
