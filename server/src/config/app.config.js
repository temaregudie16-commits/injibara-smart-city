
const express = require("express");
const path = require("node:path");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const healthRoutes = require("../presentation/routes/health.routes");
const authRoutes = require("../presentation/routes/auth.routes");
const userRoutes = require("../presentation/routes/user.routes");
const contactRoutes = require("../presentation/routes/contact.routes");
const complaintRoutes = require("../presentation/routes/complaint.routes");
const errorMiddleware = require("../shared/middleware/error.middleware");
const requestContextMiddleware = require("../shared/middleware/request-context.middleware");
const logger = require("../shared/utils/logger");
const env = require("./env");

const app = express();

// Trust Render's reverse proxy.
// This allows Express and express-rate-limit to read the real client IP.
app.set("trust proxy", 1);

app.use(helmet());
app.disable("x-powered-by");

app.use(requestContextMiddleware);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || env.allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      const error = new Error("Origin is not allowed by CORS.");
      error.statusCode = 403;
      return callback(error);
    },
    credentials: true,
  }),
);

app.use(express.json({ limit: env.requestBodyLimit }));

app.use(
  express.urlencoded({
    extended: false,
    limit: env.requestBodyLimit,
  }),
);

app.use(
  "/media/profiles",
  express.static(
    path.resolve(__dirname, "../../uploads/profile"),
    {
      dotfiles: "deny",
      fallthrough: false,
      index: false,
      maxAge: "1d",
      immutable: true,
      setHeaders(res) {
        res.setHeader("X-Content-Type-Options", "nosniff");
        res.setHeader(
          "Content-Security-Policy",
          "default-src 'none'; img-src 'self'; sandbox",
        );
      },
    },
  ),
);

app.use(
  morgan("combined", {
    stream: {
      write: (message) => {
        logger.info("HTTP access", {
          message: message.trim(),
        });
      },
    },
  }),
);

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
});

app.use("/api", apiLimiter);

// API routes
app.use("/api/health", healthRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/complaints", complaintRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found.",
    requestId: req.requestId,
  });
});

// Centralized error handler
app.use(errorMiddleware);

module.exports = app;
