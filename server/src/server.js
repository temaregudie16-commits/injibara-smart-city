const app = require("./config/app.config");
const env = require("./config/env");
const logger = require("./shared/utils/logger");
const {
  testDatabaseConnection,
  pool,
} = require("./infrastructure/database/postgres/pool");

async function startServer() {
  try {
    await testDatabaseConnection();

    const server = app.listen(env.port, () => {
      logger.info("API server listening", {
        url: `http://localhost:${env.port}`,
        environment: env.nodeEnv,
      });
    });

    let shuttingDown = false;
    const shutdown = (signal) => {
      if (shuttingDown) return;
      shuttingDown = true;
      logger.info("Graceful shutdown started", { signal });

      server.close(async (error) => {
        if (error) logger.error("HTTP server close failed", { error: error.message });
        try {
          await pool.end();
          logger.info("Database pool closed");
          process.exitCode = error ? 1 : 0;
        } catch (poolError) {
          logger.error("Database pool shutdown failed", { error: poolError.message });
          process.exitCode = 1;
        }
      });
    };

    process.once("SIGINT", () => shutdown("SIGINT"));
    process.once("SIGTERM", () => shutdown("SIGTERM"));
    return server;
  } catch (error) {
    logger.error("Failed to start server", { error: error.message });
    await pool.end().catch((poolError) => {
      logger.error("Database pool shutdown failed", { error: poolError.message });
    });
    process.exitCode = 1;
    throw error;
  }
}

if (require.main === module) {
  startServer().catch(() => {});
}

module.exports = { startServer };
