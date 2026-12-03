const multer = require("multer");
const AppError = require("../../domain/errors/app-error");

const acceptedTypes = new Set(["image/png", "image/jpeg", "image/webp"]);
const uploader = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024, files: 1, fields: 0 },
  fileFilter(_req, file, callback) {
    if (!acceptedTypes.has(file.mimetype)) return callback(new AppError("Upload a PNG, JPEG, or WebP image.", 400, "INVALID_IMAGE_TYPE"));
    callback(null, true);
  },
});

function receiveProfileImage(req, res, next) {
  uploader.single("avatar")(req, res, (error) => {
    if (!error) return next();
    if (error.code === "LIMIT_FILE_SIZE") return next(new AppError("Profile images must be 10 MB or smaller.", 413, "IMAGE_TOO_LARGE"));
    if (error instanceof AppError) return next(error);
    next(new AppError("Could not read the uploaded image.", 400, "INVALID_UPLOAD"));
  });
}

module.exports = { receiveProfileImage };
