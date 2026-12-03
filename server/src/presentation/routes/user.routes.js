const express = require("express");
const controller = require("../controllers/user.controller");
const asyncHandler = require("../../shared/middleware/async-handler.middleware");
const { validateBody } = require("../../shared/middleware/validate.middleware");
const { authenticate, requirePermission } = require("../../shared/middleware/authentication.middleware");
const { validateCreateUser } = require("../validators/auth.validators");

const router = express.Router();
router.use(authenticate);
router.get("/", requirePermission("users:read"), asyncHandler(controller.list));
router.post("/", requirePermission("users:write"), validateBody(validateCreateUser), asyncHandler(controller.create));
router.patch("/:id/active", requirePermission("users:write"), asyncHandler(controller.setActive));

module.exports = router;
