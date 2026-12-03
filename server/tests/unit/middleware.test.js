const assert = require("node:assert/strict");
const { test } = require("node:test");
const requestContextMiddleware = require("../../src/shared/middleware/request-context.middleware");
const errorMiddleware = require("../../src/shared/middleware/error.middleware");

test("request context assigns and returns a unique request id", () => {
  const headers = {};
  const req = {};
  let continued = false;
  requestContextMiddleware(req, { setHeader: (name, value) => { headers[name] = value; } }, () => {
    continued = true;
  });

  assert.match(req.requestId, /^[0-9a-f-]{36}$/i);
  assert.equal(headers["X-Request-Id"], req.requestId);
  assert.equal(continued, true);
});

test("error middleware returns a stable response with request id", () => {
  const response = {
    statusCode: null,
    body: null,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; },
  };

  errorMiddleware(
    Object.assign(new Error("Invalid input"), { statusCode: 400 }),
    { requestId: "test-request", method: "POST", originalUrl: "/api/test" },
    response,
    () => {},
  );

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.message, "Invalid input");
  assert.equal(response.body.requestId, "test-request");
});
