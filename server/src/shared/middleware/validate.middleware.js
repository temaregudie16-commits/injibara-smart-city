const AppError = require("../../domain/errors/app-error");

function validateBody(validator) {
  return function bodyValidation(req, _res, next) {
    try {
      req.validatedBody = validator(req.body || {});
      next();
    } catch (error) {
      next(error instanceof AppError ? error : new AppError("Invalid request body.", 400, "VALIDATION_ERROR"));
    }
  };
}

module.exports = { validateBody };
