const assert = require("node:assert/strict");
const { test } = require("node:test");
const { createUserService } = require("../../src/application/services/user.service");

test("user service blocks administrator creation by non-super-admins", async () => {
  const repository = { create: async () => { throw new Error("must not reach persistence"); } };
  const service = createUserService(repository);
  await assert.rejects(
    service.create({ email: "admin@example.org", fullName: "Admin User", password: "a-very-long-password", role: "ADMIN", actorRole: "CITY_MANAGER" }),
    (error) => error.statusCode === 403 && error.code === "FORBIDDEN",
  );
});

test("user service hashes passwords before persistence", async () => {
  let savedInput;
  const service = createUserService({ create: async (input) => { savedInput = input; return { id: "user-id", email: input.email }; } });
  await service.create({ email: "citizen@example.org", fullName: "Citizen User", password: "a-very-long-password", role: "CITIZEN" });
  assert.notEqual(savedInput.passwordHash, "a-very-long-password");
  assert.match(savedInput.passwordHash, /^\$2[aby]\$/);
  assert.equal(Object.hasOwn(savedInput, "password"), false);
});
