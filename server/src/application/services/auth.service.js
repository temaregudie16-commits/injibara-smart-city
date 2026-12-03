const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../../config/env");
const AppError = require("../../domain/errors/app-error");

function createAuthService(repository) {
  return {
    async login({ email, password }) {
      const user = await repository.findAuthenticationByEmail(email);
      const matches = user && user.isActive && await bcrypt.compare(password, user.passwordHash);
      if (!matches) throw new AppError("Email or password is incorrect.", 401, "INVALID_CREDENTIALS");

      await repository.updateLastLogin(user.id);
      const accessToken = jwt.sign({ sub: user.id }, env.jwt.secret, {
        algorithm: "HS256",
        expiresIn: env.jwt.expiresIn,
        issuer: "injibara-smart-city-api",
        audience: "injibara-smart-city-client",
      });
      return {
        accessToken,
        tokenType: "Bearer",
        expiresIn: env.jwt.expiresIn,
        user: publicUser(user),
      };
    },

    async registerCitizen({ email, fullName, password }) {
      const passwordHash = await bcrypt.hash(password, 12);
      try {
        return await repository.create({ email, fullName, passwordHash, role: "CITIZEN", departmentId: null });
      } catch (error) {
        if (error.code === "23505") throw new AppError("An account with this email already exists.", 409, "EMAIL_EXISTS");
        throw error;
      }
    },

    async updateProfile(userId, { fullName }) {
      const user = await repository.updateProfile(userId, fullName);
      if (!user) throw new AppError("The user account is no longer available.", 401, "UNAUTHENTICATED");
      return user;
    },
  };
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    fullName: user.fullName,
    role: user.role,
    departmentId: user.departmentId,
    avatarUrl: user.avatarUrl || null,
    permissions: user.permissions,
  };
}

module.exports = { createAuthService, publicUser };
