const fs = require("node:fs/promises");
const path = require("node:path");
const { pool } = require("./postgres/pool");
const logger = require("../../shared/utils/logger");

const SEED_FILE = path.resolve(__dirname, "../../../database/seeds/001_departments.sql");

async function runSeeds() {
  const client = await pool.connect();
  try {
    const sql = await fs.readFile(SEED_FILE, "utf8");
    await client.query("BEGIN");
    try {
      await client.query(sql);
      await client.query("COMMIT");
      logger.info("Development seed data applied");
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  } finally {
    client.release();
    await pool.end();
  }
}

if (require.main === module) {
  runSeeds().catch((error) => {
    logger.error("Development seed failed", { error: error.message });
    process.exitCode = 1;
  });
}

module.exports = { runSeeds };
