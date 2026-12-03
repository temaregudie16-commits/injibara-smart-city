const env = require("../../config/env");

const priorities = { debug: 10, info: 20, warn: 30, error: 40 };
const minimumPriority = priorities[env.logLevel] || priorities.info;

function write(level, message, metadata = {}) {
  if (priorities[level] < minimumPriority) return;
  const record = {
    timestamp: new Date().toISOString(),
    level,
    message,
    ...metadata,
  };
  const output = JSON.stringify(record);
  if (level === "error") console.error(output);
  else if (level === "warn") console.warn(output);
  else console.log(output);
}

module.exports = {
  debug: (message, metadata) => write("debug", message, metadata),
  info: (message, metadata) => write("info", message, metadata),
  warn: (message, metadata) => write("warn", message, metadata),
  error: (message, metadata) => write("error", message, metadata),
};
