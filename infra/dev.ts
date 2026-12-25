import "dotenv/config";
import { fork } from "node:child_process";
import { startMongo } from "./mongo";
import { resolve } from "node:path";
import { build } from "vite";
async function main() {
  const port = process.env.PORT || "3000";
  Object.assign(process.env, {
    STUDIO_LOCAL: "1",
    APP_ORIGIN: "http://127.0.0.1:" + port,
    MEDIA_ROOT: resolve(".local/media"),
  });
  await build({ root: resolve("apps/web") });
  process.env.NODE_ENV = "development";
  const rs = await startMongo(true);
  const { start } = await import("../apps/api/server");

  const server = await start();
  const worker = fork(resolve("infra/local-worker.ts"), [], {
    execArgv: ["--import", "tsx"],
  });
  worker.on("exit", () => {
    if (server.listening)
      console.error("Local worker stopped. Restart pnpm dev.");
  });
  async function stop() {
    worker.kill();
    server.close();
    await rs.stop({ doCleanup: false });
    process.exit(0);
  }
  process.once("SIGINT", stop);
  process.once("SIGTERM", stop);
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
