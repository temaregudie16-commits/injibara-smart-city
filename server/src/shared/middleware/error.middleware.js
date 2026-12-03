const logger = require("../utils/logger");

function errorMiddleware(error, req, res, _next) {
  const statusCode = Number.isInteger(error.statusCode)
    ? error.statusCode
    : Number.isInteger(error.status) ? error.status : 500;
  logger.error("Request failed", {
    requestId: req.requestId,
    method: req.method,
    path: req.originalUrl,
    statusCode,
    error: error.message,
    ...(process.env.NODE_ENV === "development" ? { stack: error.stack } : {}),
  });

  res.status(statusCode).json({
    success: false,
    message: statusCode >= 500 && process.env.NODE_ENV === "production"
      ? "Internal server error."
      : error.message || "Request failed.",
    code: error.code || (statusCode >= 500 ? "INTERNAL_ERROR" : "REQUEST_ERROR"),
    requestId: req.requestId,
  });
}

module.exports = errorMiddleware;
