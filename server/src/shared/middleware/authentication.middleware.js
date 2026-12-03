const jwt = require("jsonwebtoken");
const env = require("../../config/env");
const AppError = require("../../domain/errors/app-error");
const { userRepository } = require("../../infrastructure/repositories/postgres-user.repository");

async function authenticate(req, _res, next) {
  try {
    const authorization = req.get("authorization") || "";
    const [scheme, token] = authorization.split(" ");
    if (scheme !== "Bearer" || !token) throw new AppError("Authentication required.", 401, "UNAUTHENTICATED");

    const payload = jwt.verify(token, env.jwt.secret, {
      algorithms: ["HS256"],
      issuer: "injibara-smart-city-api",
      audience: "injibara-smart-city-client",
    });
    if (typeof payload.sub !== "string") throw new AppError("Invalid authentication token.", 401, "INVALID_TOKEN");
    const user = await userRepository.findAuthenticationById(payload.sub);
    if (!user || !user.isActive) throw new AppError("Account is unavailable.", 401, "UNAUTHENTICATED");

    req.user = {
      id: user.id,
      email: user.email,
      fullName: user.fullName,
      role: user.role,
      permissions: user.permissions,
      departmentId: user.departmentId,
      avatarUrl: user.avatarUrl || null,
    };
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(new AppError("Invalid or expired authentication token.", 401, "INVALID_TOKEN"));
    }
    next(error);
  }
}

function requirePermission(permission) {
  return function permissionCheck(req, _res, next) {
    if (!req.user) return next(new AppError("Authentication required.", 401, "UNAUTHENTICATED"));
    if (!req.user.permissions.includes(permission)) {
      return next(new AppError("You do not have permission to perform this action.", 403, "FORBIDDEN"));
    }
    next();
  };
}

module.exports = { authenticate, requirePermission };
