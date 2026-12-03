const assert = require("node:assert/strict");
const { test } = require("node:test");
const { imageExtension } = require("../../src/infrastructure/storage/local-profile-image.storage");

test("profile image validation recognizes PNG, JPEG and WebP signatures", () => {
  assert.equal(imageExtension(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])), ".png");
  assert.equal(imageExtension(Buffer.from([255, 216, 255, 0])), ".jpg");
  const webp = Buffer.alloc(12);
  webp.write("RIFF", 0, "ascii");
  webp.write("WEBP", 8, "ascii");
  assert.equal(imageExtension(webp), ".webp");
});

test("profile image validation rejects other file formats", () => {
  assert.throws(() => imageExtension(Buffer.from("<svg></svg>")), /not a supported/);
});
