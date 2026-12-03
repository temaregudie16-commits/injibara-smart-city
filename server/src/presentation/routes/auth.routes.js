const express = require("express");
const rateLimit = require("express-rate-limit");
const controller = require("../controllers/auth.controller");
const asyncHandler = require("../../shared/middleware/async-handler.middleware");
const { validateBody } = require("../../shared/middleware/validate.middleware");
const { authenticate } = require("../../shared/middleware/authentication.middleware");
const { validateLogin, validateRegistration, validateProfileUpdate } = require("../validators/auth.validators");
const { receiveProfileImage } = require("../middleware/profile-image.middleware");

const router = express.Router();
const signInLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: { success: false, message: "Too many authentication attempts. Try again later." },
});

router.post("/login", signInLimiter, validateBody(validateLogin), asyncHandler(controller.login));
router.post("/register", signInLimiter, validateBody(validateRegistration), asyncHandler(controller.register));
router.get("/me", authenticate, asyncHandler(controller.me));
router.patch("/me", authenticate, validateBody(validateProfileUpdate), asyncHandler(controller.updateMe));
router.post("/me/avatar", authenticate, receiveProfileImage, asyncHandler(controller.updateAvatar));

module.exports = router;
