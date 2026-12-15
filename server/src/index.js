import http from "node:http";
import { createApp } from "./app.js";
import { config } from "./config.js";
import { connect } from "./db.js";
import { seedDefaults, seedDemoIfRequested } from "./seed.js";
import { disconnectDatabase } from "@subscript/shared/db";
import { startCleanupLoop } from "./services/cleanup.js";
import { logger } from "./logger.js";

const app = createApp();
const server = http.createServer(app);

async function main() {
  await connect();
  await seedDefaults();
  await seedDemoIfRequested();
  startCleanupLoop();
  server.listen(config.port, () => {
    logger.info("api.listening", {
      port: config.port,
      env: config.nodeEnv,
      mocks: !config.isProduction,
      site: config.publicSiteUrl,
      providers: {
        storage: config.storageProvider,
        stt: config.sttProvider,
        payments: config.paymentsProvider,
        email: config.emailProvider,
        google: config.googleAuthProvider,
        queue: config.queueDriver,
      },
    });
  });
}

const shutdown = async (signal) => {
  logger.info("api.shutdown", { signal });
  server.close(async () => {
    await disconnectDatabase();
    process.exit(0);
  });
  setTimeout(() => process.exit(1), 15000).unref();
};

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));

// A rejected promise that nobody handled must not take the whole API down:
// the request that caused it has already answered (or failed) on its own, and
// killing the process would drop every other in-flight request with it. The
// error is logged with its stack so it is still visible in production logs.
process.on("unhandledRejection", (reason) => {
  logger.error("api.unhandled_rejection", {
    message: reason?.message || String(reason),
    stack: reason?.stack || null,
  });
});

process.on("uncaughtException", (error) => {
  logger.error("api.uncaught_exception", { message: error?.message || String(error), stack: error?.stack || null });
  process.exit(1);
});

main().catch((error) => {
  logger.error("api.start_failed", { message: error.message, stack: error.stack });
  process.exit(1);
});
