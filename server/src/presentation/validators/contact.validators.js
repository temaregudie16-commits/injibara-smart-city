const AppError = require("../../domain/errors/app-error");

function requiredText(value, field, maximum) {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.trim().length > maximum
  ) {
    throw new AppError(
      `${field} is required and must not exceed ${maximum} characters.`,
      400,
      "VALIDATION_ERROR",
    );
  }

  return value.trim();
}

// Validate public contact form.
function validateContactMessage(body) {
  const name = requiredText(body.name, "Name", 120);
  const email = requiredText(body.email, "Email", 254).toLowerCase();
  const subject = requiredText(body.subject, "Subject", 160);
  const message = requiredText(body.message, "Message", 3000);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new AppError("Enter a valid email address.", 400, "VALIDATION_ERROR");
  }

  if (message.length < 10) {
    throw new AppError(
      "Message must be at least 10 characters.",
      400,
      "VALIDATION_ERROR",
    );
  }

  return { name, email, subject, message };
}

// Validate admin status updates.
function validateContactStatus(body) {
  const allowedStatuses = ["NEW", "IN_PROGRESS", "RESOLVED"];

  if (!allowedStatuses.includes(body.status)) {
    throw new AppError(
      "Status must be NEW, IN_PROGRESS, or RESOLVED.",
      400,
      "VALIDATION_ERROR",
    );
  }

  return { status: body.status };
}

module.exports = {
  validateContactMessage,
  validateContactStatus,
};
