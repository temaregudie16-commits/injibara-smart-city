const AppError = require("../../domain/errors/app-error");

function requiredText(value, field, maxLength) {
  if (typeof value !== "string" || !value.trim() || value.trim().length > maxLength) {
    throw new AppError(`${field} is required and must not exceed ${maxLength} characters.`, 400, "VALIDATION_ERROR");
  }
  return value.trim();
}

function validateLogin(body) {
  const email = requiredText(body.email, "Email", 254).toLowerCase();
  if (typeof body.password !== "string" || !body.password.length || Buffer.byteLength(body.password, "utf8") > 72) {
    throw new AppError("Password is required and must not exceed 72 UTF-8 bytes.", 400, "VALIDATION_ERROR");
  }
  const password = body.password;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new AppError("Enter a valid email address.", 400, "VALIDATION_ERROR");
  return { email, password };
}

function validateRegistration(body) {
  const input = validateLogin(body);
  const fullName = requiredText(body.fullName, "Full name", 160);
  if (input.password.length < 12) throw new AppError("Password must be at least 12 characters.", 400, "VALIDATION_ERROR");
  return { ...input, fullName };
}

function validateCreateUser(body) {
  const input = validateRegistration(body);
  const role = requiredText(body.role, "Role", 40).toUpperCase();
  const allowedRoles = ["ADMIN", "CITY_MANAGER", "TRAFFIC_OFFICER", "WASTE_MANAGER", "ENVIRONMENT_OFFICER", "UTILITY_OFFICER", "CITIZEN"];
  if (!allowedRoles.includes(role)) throw new AppError("Role cannot be assigned through this endpoint.", 400, "VALIDATION_ERROR");
  const departmentId = body.departmentId == null ? null : requiredText(body.departmentId, "Department ID", 36);
  if (departmentId && !/^[0-9a-f-]{36}$/i.test(departmentId)) throw new AppError("Department ID must be a UUID.", 400, "VALIDATION_ERROR");
  return { ...input, role, departmentId };
}

function validateProfileUpdate(body) {
  const fullName = requiredText(body.fullName, "Full name", 160);
  if (fullName.length < 2) throw new AppError("Full name must contain at least 2 characters.", 400, "VALIDATION_ERROR");
  return { fullName };
}

module.exports = { validateLogin, validateRegistration, validateCreateUser, validateProfileUpdate };
