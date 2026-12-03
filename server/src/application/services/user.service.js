const bcrypt = require("bcryptjs");
const AppError = require("../../domain/errors/app-error");
const UserAccount = require("../../domain/entities/user.entity");

function createUserService(repository) {
  return {
    async create(input) {
      if (input.role === "ADMIN" && input.actorRole !== "SUPER_ADMIN") {
        throw new AppError("Only a super administrator can create administrator accounts.", 403, "FORBIDDEN");
      }
      const passwordHash = await bcrypt.hash(input.password, 12);
      const account = new UserAccount({ ...input, passwordHash });
      try {
        return await repository.create(account.toPersistence());
      } catch (error) {
        if (error.code === "23505") throw new AppError("An account with this email already exists.", 409, "EMAIL_EXISTS");
        if (error.code === "23503") throw new AppError("The selected department does not exist.", 400, "INVALID_DEPARTMENT");
        throw error;
      }
    },

    list(query) {
      return repository.list(query);
    },

    async setActive(id, isActive, actor) {
      const user = await repository.setActive(id, isActive, actor.id, actor.role);
      if (!user) throw new AppError("User was not found.", 404, "USER_NOT_FOUND");
      return user;
    },
  };
}

module.exports = { createUserService };
