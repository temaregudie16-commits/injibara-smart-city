const { randomUUID } = require("node:crypto");
const cloudinary = require("../../config/cloudinary.config");
const AppError = require("../../domain/errors/app-error");
const { imageExtension } = require("./local-profile-image.storage");

const PROFILE_FOLDER = "injibara-smart-city/profiles";

const cloudinaryProfileImageStorage = {
  async save(buffer) {
    imageExtension(buffer);

    const publicId = `${PROFILE_FOLDER}/${randomUUID()}`;

    return new Promise((resolve, reject) => {
      const upload = cloudinary.uploader.upload_stream(
        {
          public_id: publicId,
          resource_type: "image",
          overwrite: false,
        },
        (error, result) => {
          if (error) {
            return reject(
              new AppError(
                "Could not upload profile image to Cloudinary.",
                502,
                "IMAGE_STORAGE_FAILED",
              ),
            );
          }

          resolve({
            filename: result.public_id,
            url: result.secure_url,
          });
        },
      );

      upload.end(buffer);
    });
  },

  async remove(filename) {
    if (
      typeof filename !== "string" ||
      !filename.startsWith(`${PROFILE_FOLDER}/`)
    ) {
      return;
    }

    await cloudinary.uploader.destroy(filename, {
      resource_type: "image",
    });
  },
};

module.exports = { cloudinaryProfileImageStorage };
