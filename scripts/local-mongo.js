/**
 * Starts an ephemeral MongoDB replica set for local development so the full
 * product (including transactions) runs without installing MongoDB.
 * This is a real MongoDB engine, not a mock. Production uses MONGODB_URI.
 */
import net from "node:net";
import path from "node:path";
import fs from "node:fs";
import { MongoMemoryReplSet } from "mongodb-memory-server";

const port = Number(process.env.MONGO_PORT || 27018);
const dataDir = path.resolve(".data");
fs.mkdirSync(dataDir, { recursive: true });
fs.mkdirSync(path.join(dataDir, "mongodb"), { recursive: true });
fs.mkdirSync(path.join(dataDir, "mongodb-binaries"), { recursive: true });

function isPortOpen(portToCheck) {
  return new Promise((resolve) => {
    const socket = net.connect({ host: "127.0.0.1", port: portToCheck });
    socket.once("connect", () => {
      socket.destroy();
      resolve(true);
    });
    socket.once("error", () => resolve(false));
    socket.setTimeout(800, () => {
      socket.destroy();
      resolve(false);
    });
  });
}

const open = await isPortOpen(port);
if (open) {
  const { default: mongoose } = await import("mongoose");
  try {
    await mongoose.connect(`mongodb://127.0.0.1:${port}/admin?directConnection=true`, {
      serverSelectionTimeoutMS: 3000,
    });
    const info = await mongoose.connection.db.admin().command({ hello: 1 });
    if (info.setName) {
      console.log(`[mongo] Using the existing replica set "${info.setName}" on port ${port}.`);
      await mongoose.disconnect();
      setInterval(() => {}, 1 << 30);
    } else {
      console.error(
        `[mongo] Port ${port} is a standalone MongoDB. Transactions need a replica set.\n` +
          `[mongo] Stop it, or run MONGO_PORT=27018 npm run dev:mongo and point MONGODB_URI at that URI.`
      );
      await mongoose.disconnect();
      process.exit(1);
    }
  } catch (error) {
    console.error(`[mongo] Port ${port} is in use but not reachable as MongoDB: ${error.message}`);
    process.exit(1);
  }
} else {
  console.log(`[mongo] Starting ephemeral MongoDB replica set on port ${port} (first run downloads the binary)…`);
  const replSet = await MongoMemoryReplSet.create({
    replSet: { count: 1, name: "rs0", storageEngine: "wiredTiger" },
    instanceOpts: [{ port, dbPath: path.join(dataDir, "mongodb") }],
    binary: { downloadDir: path.join(dataDir, "mongodb-binaries") },
  });
  const uri = replSet.getUri("subscript");
  console.log(`[mongo] Ready: ${uri}`);
  fs.writeFileSync(path.join(dataDir, "mongo-uri.txt"), uri, "utf8");
  const shutdown = async () => {
    console.log("[mongo] Stopping…");
    await replSet.stop();
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);
  setInterval(() => {}, 1 << 30);
}
