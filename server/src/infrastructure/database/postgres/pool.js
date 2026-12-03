const { Pool } = require("pg");
const env = require("../../../../src/config/env");
const logger = require("../../../../src/shared/utils/logger");

const pool = new Pool({
  host: env.database.host,
  port: env.database.port,
  database: env.database.name,
  user: env.database.user,
  password: env.database.password,

  max: env.database.maxConnections,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: env.database.connectionTimeoutMillis,
  application_name: "injibara-smart-city-api",
});

pool.on("connect", () => {
  logger.debug("PostgreSQL client connected");
});

pool.on("error", (error) => {
  logger.error("Unexpected PostgreSQL pool error", { error: error.message });
});

async function testDatabaseConnection() {
  const client = await pool.connect();

  try {
    await client.query("SELECT 1");
    logger.info("PostgreSQL connection verified", {
      host: env.database.host,
      port: env.database.port,
      database: env.database.name,
    });
  } finally {
    client.release();
  }
}

module.exports = {
  pool,
  testDatabaseConnection,
};
