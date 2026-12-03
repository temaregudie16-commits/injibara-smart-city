const path = require("node:path");
const { pool } = require("./postgres/pool");
const { discoverMigrations } = require("./migration-utils");
const logger = require("../../shared/utils/logger");

const MIGRATIONS_DIRECTORY = path.resolve(__dirname, "../../../database/migrations");
const MIGRATION_LOCK_ID = 714202605;

async function runMigrations() {
  const client = await pool.connect();
  let locked = false;

  try {
    await client.query("SELECT pg_advisory_lock($1)", [MIGRATION_LOCK_ID]);
    locked = true;
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        version text PRIMARY KEY,
        checksum char(64) NOT NULL,
        applied_at timestamptz NOT NULL DEFAULT now()
      )
    `);

    const migrations = await discoverMigrations(MIGRATIONS_DIRECTORY);
    const appliedResult = await client.query("SELECT version, checksum FROM schema_migrations");
    const applied = new Map(appliedResult.rows.map((row) => [row.version, row.checksum.trim()]));

    for (const migration of migrations) {
      if (applied.has(migration.name)) {
        if (applied.get(migration.name) !== migration.checksum) {
          throw new Error(`Applied migration was modified: ${migration.name}`);
        }
        logger.info("Migration already applied", { migration: migration.name });
        continue;
      }

      await client.query("BEGIN");
      try {
        await client.query(migration.sql);
        await client.query(
          "INSERT INTO schema_migrations (version, checksum) VALUES ($1, $2)",
          [migration.name, migration.checksum],
        );
        await client.query("COMMIT");
        logger.info("Migration applied", { migration: migration.name });
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }
    logger.info("Database migrations complete", { count: migrations.length });
  } finally {
    if (locked) {
      await client.query("SELECT pg_advisory_unlock($1)", [MIGRATION_LOCK_ID]).catch((error) => {
        logger.error("Failed to release migration lock", { error: error.message });
      });
    }
    client.release();
    await pool.end();
  }
}

if (require.main === module) {
  runMigrations().catch((error) => {
    logger.error("Database migration failed", { error: error.message });
    process.exitCode = 1;
  });
}

module.exports = { runMigrations };
