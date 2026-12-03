require("dotenv").config();
const bcrypt = require("bcryptjs");
const { pool } = require("./postgres/pool");
const logger = require("../../shared/utils/logger");

async function bootstrapSuperAdmin() {
  const email = process.env.BOOTSTRAP_ADMIN_EMAIL?.trim().toLowerCase();
  const fullName = process.env.BOOTSTRAP_ADMIN_NAME?.trim();
  const password = process.env.BOOTSTRAP_ADMIN_PASSWORD;
  if (!email || !fullName || !password || Buffer.byteLength(password, "utf8") > 72 || password.length < 12) {
    throw new Error("Set BOOTSTRAP_ADMIN_EMAIL, BOOTSTRAP_ADMIN_NAME and a 12+ character BOOTSTRAP_ADMIN_PASSWORD (max 72 UTF-8 bytes) before running this command.");
  }

  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    await client.query("SELECT pg_advisory_xact_lock($1)", [714202607]);
    const existing = await client.query(
      `SELECT 1 FROM users u JOIN roles r ON r.id = u.role_id WHERE r.code = 'SUPER_ADMIN' LIMIT 1`,
    );
    if (existing.rowCount > 0) throw new Error("A super administrator already exists; bootstrap is only allowed once.");

    const passwordHash = await bcrypt.hash(password, 12);
    const created = await client.query(
      `INSERT INTO users (email, full_name, password_hash, role_id)
       SELECT $1, $2, $3, id FROM roles WHERE code = 'SUPER_ADMIN'
       ON CONFLICT (email) DO NOTHING RETURNING id`,
      [email, fullName, passwordHash],
    );
    if (created.rowCount !== 1) throw new Error("That email already belongs to an account; bootstrap made no changes.");

    await client.query("COMMIT");
    logger.info("Initial super administrator created. Store the credentials securely and remove the bootstrap values from the environment.");
  } catch (error) {
    await client.query("ROLLBACK").catch(() => {});
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

if (require.main === module) {
  bootstrapSuperAdmin().catch((error) => {
    logger.error("Super administrator bootstrap failed", { error: error.message });
    process.exitCode = 1;
  });
}

module.exports = { bootstrapSuperAdmin };
