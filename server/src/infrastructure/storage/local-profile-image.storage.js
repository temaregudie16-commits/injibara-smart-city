const { randomUUID } = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");
const AppError = require("../../domain/errors/app-error");

const PROFILE_DIRECTORY = path.resolve(__dirname, "../../../uploads/profile");

function imageExtension(buffer) {
  if (
    buffer.length >= 8 &&
    buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))
  )
    return ".png";
  if (
    buffer.length >= 3 &&
    buffer[0] === 0xff &&
    buffer[1] === 0xd8 &&
    buffer[2] === 0xff
  )
    return ".jpg";
  if (
    buffer.length >= 12 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  )
    return ".webp";
  throw new AppError(
    "The uploaded file is not a supported PNG, JPEG, or WebP image.",
    400,
    "INVALID_IMAGE",
  );
}

const localProfileImageStorage = {
  async save(buffer) {
    const extension = imageExtension(buffer);
    await fs.mkdir(PROFILE_DIRECTORY, { recursive: true });
    const filename = `${randomUUID()}${extension}`;
    await fs.writeFile(path.join(PROFILE_DIRECTORY, filename), buffer, {
      flag: "wx",
    });
    return { filename, url: `/media/profiles/${filename}` };
  },

  async remove(filename) {
    if (!/^[0-9a-f-]{36}\.(png|jpg|webp)$/.test(filename)) return;
    await fs.unlink(path.join(PROFILE_DIRECTORY, filename));
  },
};

module.exports = { localProfileImageStorage, imageExtension };
