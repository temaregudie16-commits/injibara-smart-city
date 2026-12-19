const { createAuthService, publicUser } = require("../../application/services/auth.service");
const { createProfileImageService } = require("../../application/services/profile-image.service");
const { cloudinaryProfileImageStorage } = require("../../infrastructure/storage/cloudinary-profile-image.storage");
const { userRepository } = require("../../infrastructure/repositories/postgres-user.repository");

const authService = createAuthService(userRepository);
const profileImageService = createProfileImageService(userRepository, cloudinaryProfileImageStorage);

const authController = {
  async login(req, res) {
    res.status(200).json({ success: true, data: await authService.login(req.validatedBody) });
  },

  async register(req, res) {
    const user = await authService.registerCitizen(req.validatedBody);
    res.status(201).json({ success: true, data: { user: publicUser(user) } });
  },

  me(req, res) {
    res.status(200).json({ success: true, data: { user: req.user } });
  },

  async updateMe(req, res) {
    const updated = await authService.updateProfile(req.user.id, req.validatedBody);
    res.status(200).json({ success: true, data: { user: { ...req.user, ...updated } } });
  },

  async updateAvatar(req, res) {
    const user = await profileImageService.upload(req.user.id, req.file);
    res.status(200).json({ success: true, data: { user: { ...req.user, ...user } } });
  },
};

module.exports = authController;
