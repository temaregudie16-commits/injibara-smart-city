const express = require("express");
const rateLimit = require("express-rate-limit");

const controller = require("../controllers/contact.controller");
const asyncHandler = require("../../shared/middleware/async-handler.middleware");
const { validateBody } = require("../../shared/middleware/validate.middleware");

const {
  validateContactMessage,
  validateContactStatus,
} = require("../validators/contact.validators");

const {
  authenticate,
  requirePermission,
} = require("../../shared/middleware/authentication.middleware");

const router = express.Router();

// Limit public contact form submissions.
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many contact requests. Please try again later.",
  },
});

// PUBLIC ROUTE
// Citizens can submit messages without logging in.
router.post(
  "/",
  contactLimiter,
  validateBody(validateContactMessage),
  asyncHandler(controller.submit),
);

// ADMIN ROUTES
// All routes below require authentication.
router.use(authenticate);

// View contact message statistics.
router.get(
  "/statistics",
  requirePermission("contacts:read"),
  asyncHandler(controller.getStatistics),
);

// List and search messages.
router.get(
  "/",
  requirePermission("contacts:read"),
  asyncHandler(controller.list),
);

// View one message.
router.get(
  "/:id",
  requirePermission("contacts:read"),
  asyncHandler(controller.getById),
);

// Update message status.
router.patch(
  "/:id/status",
  requirePermission("contacts:write"),
  validateBody(validateContactStatus),
  asyncHandler(controller.updateStatus),
);

module.exports = router;
