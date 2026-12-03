const ROLES = require("../../shared/constants/roles");
const AppError = require("../errors/app-error");

const ALLOWED_ROLES = new Set(Object.values(ROLES));

class UserAccount {
  constructor({ id, email, fullName, role, departmentId = null, passwordHash, isActive = true }) {
    if (!email || typeof email !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new AppError("A valid email address is required.", 400, "INVALID_USER");
    }
    if (!fullName || typeof fullName !== "string" || !fullName.trim() || fullName.trim().length > 160) {
      throw new AppError("A valid user name is required.", 400, "INVALID_USER");
    }
    if (!ALLOWED_ROLES.has(role)) throw new AppError("A valid user role is required.", 400, "INVALID_USER");
    if (typeof passwordHash !== "string" || !passwordHash.startsWith("$2")) {
      throw new AppError("A hashed password is required.", 400, "INVALID_USER");
    }
    this.id = id || null;
    this.email = email.trim().toLowerCase();
    this.fullName = fullName.trim();
    this.role = role;
    this.departmentId = departmentId;
    this.passwordHash = passwordHash;
    this.isActive = Boolean(isActive);
  }

  toPersistence() {
    return {
      email: this.email,
      fullName: this.fullName,
      role: this.role,
      departmentId: this.departmentId,
      passwordHash: this.passwordHash,
    };
  }
}

module.exports = UserAccount;
