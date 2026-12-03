const { createHash } = require("node:crypto");
const fs = require("node:fs/promises");
const path = require("node:path");

const MIGRATION_FILE_PATTERN = /^\d{3,}_[a-z0-9]+(?:[_-][a-z0-9]+)*\.sql$/i;

async function discoverMigrations(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const sqlFiles = entries.filter(
    (entry) => entry.isFile() && entry.name.endsWith(".sql"),
  );

  for (const file of sqlFiles) {
    if (!MIGRATION_FILE_PATTERN.test(file.name)) {
      throw new Error(`Invalid migration filename: ${file.name}`);
    }
  }

  const migrations = await Promise.all(
    sqlFiles.map(async ({ name }) => {
      const filePath = path.join(directory, name);
      const sql = await fs.readFile(filePath, "utf8");

      if (!sql.trim()) {
        throw new Error(`Migration is empty: ${name}`);
      }

      return {
        name,
        sql,
        checksum: createHash("sha256").update(sql).digest("hex"),
      };
    }),
  );

  migrations.sort((left, right) => left.name.localeCompare(right.name));

  const seenVersions = new Set();

  for (const migration of migrations) {
    const version = Number(migration.name.match(/^\d+/)[0]);

    if (seenVersions.has(version)) {
      throw new Error(`Duplicate migration version: ${version}`);
    }

    seenVersions.add(version);
  }

  return migrations;
}

module.exports = { discoverMigrations, MIGRATION_FILE_PATTERN };
