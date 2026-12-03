const { userRepository } = require("../../infrastructure/repositories/postgres-user.repository");
const { createUserService } = require("../../application/services/user.service");

const userService = createUserService(userRepository);

function parseListQuery(query) {
  const page = Math.max(1, Number.parseInt(query.page, 10) || 1);
  const limit = Math.min(100, Math.max(1, Number.parseInt(query.limit, 10) || 20));
  const active = query.active === undefined ? undefined : query.active === "true";
  return { search: query.search?.trim() || undefined, role: query.role?.trim().toUpperCase(), active, limit, offset: (page - 1) * limit, page };
}

const userController = {
  async list(req, res) {
    const query = parseListQuery(req.query);
    const result = await userService.list(query);
    res.status(200).json({ success: true, data: result.items, pagination: { page: query.page, limit: query.limit, total: result.total, pages: Math.ceil(result.total / query.limit) } });
  },

  async create(req, res) {
    const user = await userService.create({ ...req.validatedBody, actorRole: req.user.role });
    res.status(201).json({ success: true, data: user });
  },

  async setActive(req, res) {
    const active = req.body?.active;
    if (typeof active !== "boolean") {
      const AppError = require("../../domain/errors/app-error");
      throw new AppError("The active field must be a boolean.", 400, "VALIDATION_ERROR");
    }
    const user = await userService.setActive(req.params.id, active, req.user);
    res.status(200).json({ success: true, data: user });
  },
};

module.exports = userController;
