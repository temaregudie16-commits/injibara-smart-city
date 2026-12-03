const AppError = require("../../domain/errors/app-error");

function createContactService(repository) {
  return {
    // Public contact form
    async submit(input) {
      try {
        return await repository.create({
          name: input.name.trim(),
          email: input.email.trim().toLowerCase(),
          subject: input.subject.trim(),
          message: input.message.trim(),
        });
      } catch (error) {
        throw new AppError(
          "Unable to record your message right now. Please try again later.",
          503,
          "CONTACT_UNAVAILABLE",
        );
      }
    },

    // Admin inbox: list messages
    async list(input) {
      return repository.list(input);
    },

    // Admin inbox: count messages
    async getStatistics() {
      return repository.countByStatus();
    },

    // Admin inbox: view one message
    async getById(id) {
      const message = await repository.findById(id);

      if (!message) {
        throw new AppError(
          "Contact message not found.",
          404,
          "CONTACT_NOT_FOUND",
        );
      }

      return message;
    },

    // Admin inbox: change message status
    async updateStatus(id, status) {
      const message = await repository.updateStatus(id, status);

      if (!message) {
        throw new AppError(
          "Contact message not found.",
          404,
          "CONTACT_NOT_FOUND",
        );
      }

      return message;
    },
  };
}

module.exports = { createContactService };
