const assert = require("node:assert/strict");
const { test } = require("node:test");
const { validateContactMessage } = require("../../src/presentation/validators/contact.validators");

test("contact submission trims fields and normalizes email", () => {
  const result = validateContactMessage({
    name: "  Injibara Resident ",
    email: " PERSON@EXAMPLE.ORG ",
    subject: "  Service question ",
    message: "  Please share more details about the platform.  ",
  });
  assert.equal(result.name, "Injibara Resident");
  assert.equal(result.email, "person@example.org");
  assert.equal(result.subject, "Service question");
});

test("contact submission rejects invalid email and very short messages", () => {
  assert.throws(() => validateContactMessage({ name: "A Person", email: "bad", subject: "Question", message: "A sufficiently long message." }), /valid email/);
  assert.throws(() => validateContactMessage({ name: "A Person", email: "a@example.org", subject: "Question", message: "short" }), /at least 10 characters/);
});
