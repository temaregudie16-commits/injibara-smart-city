const AppError = require("../../domain/errors/app-error");

function createProfileImageService(userRepository, imageStorage) {
  return {
    async upload(userId, file) {
      if (!file?.buffer) throw new AppError("Choose a profile image to upload.", 400, "IMAGE_REQUIRED");
      const stored = await imageStorage.save(file.buffer);
      try {
        const user = await userRepository.updateAvatarUrl(userId, stored.url);
        if (!user) throw new AppError("The user account is no longer available.", 401, "UNAUTHENTICATED");
        return user;
      } catch (error) {
        await imageStorage.remove(stored.filename).catch(() => {});
        throw error;
      }
    },
  };
}

module.exports = { createProfileImageService };
