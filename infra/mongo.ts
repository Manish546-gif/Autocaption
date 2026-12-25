import { MongoMemoryReplSet } from "mongodb-memory-server-core";
import { mkdirSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { homedir } from "node:os";
export async function startMongo(persist = false) {
  const dbPath = resolve(".local/mongo");
  if (persist) mkdirSync(dbPath, { recursive: true });
  const cached = resolve(
    homedir(),
    ".cache/mongodb-binaries/mongod-x64-win32-7.0.24.exe",
  );
  const rs = await MongoMemoryReplSet.create({
    binary: {
      version: "7.0.24",
      systemBinary:
        process.platform === "win32" && existsSync(cached) ? cached : undefined,
    },
    replSet: {
      count: 1,
      storageEngine: "wiredTiger",
      ip: "127.0.0.1",
      name: "studio",
    },
    instanceOpts: persist ? [{ dbPath, port: 27431 }] : [],
  });
  process.env.MONGO_URI = rs.getUri("studio");
  return rs;
}
