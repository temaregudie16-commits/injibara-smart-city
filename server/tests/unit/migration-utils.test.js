const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const { afterEach, test } = require("node:test");
const { discoverMigrations } = require("../../src/infrastructure/database/migration-utils");

let temporaryDirectory;

afterEach(async () => {
  if (temporaryDirectory) {
    await fs.rm(temporaryDirectory, { recursive: true, force: true });
    temporaryDirectory = undefined;
  }
});

async function makeDirectory() {
  temporaryDirectory = await fs.mkdtemp(path.join(os.tmpdir(), "injibara-migrations-"));
  return temporaryDirectory;
}

test("migration discovery sorts files and calculates stable checksums", async () => {
  const directory = await makeDirectory();
  await fs.writeFile(path.join(directory, "002_second.sql"), "SELECT 2;\n");
  await fs.writeFile(path.join(directory, "001_first.sql"), "SELECT 1;\n");

  const migrations = await discoverMigrations(directory);
  assert.deepEqual(migrations.map(({ name }) => name), ["001_first.sql", "002_second.sql"]);
  assert.match(migrations[0].checksum, /^[a-f0-9]{64}$/);
});

test("migration discovery rejects invalid filenames and duplicate versions", async (context) => {
  const directory = await makeDirectory();
  await fs.writeFile(path.join(directory, "bad-name.sql"), "SELECT 1;");
  await assert.rejects(discoverMigrations(directory), /Invalid migration filename/);

  await fs.rm(path.join(directory, "bad-name.sql"));
  await fs.writeFile(path.join(directory, "001_first.sql"), "SELECT 1;");
  await fs.writeFile(path.join(directory, "001_second.sql"), "SELECT 2;");
  await assert.rejects(discoverMigrations(directory), /Duplicate migration version/);
  context.diagnostic("Temporary SQL fixtures only; no database is accessed.");
});
