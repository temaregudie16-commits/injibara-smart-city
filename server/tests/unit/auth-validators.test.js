const assert = require("node:assert/strict");
const { test } = require("node:test");
const { validateLogin, validateRegistration, validateCreateUser } = require("../../src/presentation/validators/auth.validators");

test("login normalizes email but preserves password whitespace", () => {
  const result = validateLogin({ email: " User@Example.org ", password: "  exact password  " });
  assert.equal(result.email, "user@example.org");
  assert.equal(result.password, "  exact password  ");
});

test("registration enforces a strong password and user role assignment boundaries", () => {
  assert.throws(() => validateRegistration({ email: "a@b.org", fullName: "A B", password: "short" }), /12 characters/);
  assert.throws(() => validateCreateUser({ email: "a@b.org", fullName: "A B", password: "long-enough-password", role: "SUPER_ADMIN" }), /Role cannot be assigned/);
  assert.equal(validateCreateUser({ email: "a@b.org", fullName: "A B", password: "long-enough-password", role: "CITIZEN" }).role, "CITIZEN");
});
