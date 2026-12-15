import mongoose from "mongoose";

mongoose.set("strictQuery", true);

export async function connectDatabase({ uri, dbName = "subscript", retrySeconds = 0 } = {}) {
  if (!uri) throw new Error("connectDatabase requires a MongoDB URI");
  const started = Date.now();
  for (;;) {
    try {
      await mongoose.connect(uri, {
        dbName,
        serverSelectionTimeoutMS: 8000,
        maxPoolSize: 20,
      });
      return mongoose.connection;
    } catch (error) {
      if (Date.now() - started > retrySeconds * 1000) throw error;
      await new Promise((resolve) => setTimeout(resolve, 1500));
    }
  }
}

export async function disconnectDatabase() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}

/** Mongoose retries TransientTransactionError and UnknownTransactionCommitResult. */
export async function withTransaction(fn) {
  if (mongoose.connection.readyState !== 1) {
    throw new Error("Database is not connected");
  }
  return mongoose.connection.transaction(fn);
}

/**
 * Serialises every ledger mutation for a workspace by touching a single
 * workspace document inside the transaction. Mongo turns concurrent writes to
 * the same document into a write conflict, so one transaction retries with a
 * fresh snapshot. Balance itself stays a SUM over the append-only ledger.
 */
export async function lockLedger(session, Workspace, workspaceId) {
  const updated = await Workspace.findOneAndUpdate(
    { _id: workspaceId, deletedAt: null },
    { $inc: { ledgerVersion: 1 } },
    { session, returnDocument: "after" }
  );
  if (!updated) {
    const error = new Error("Workspace not found");
    error.status = 404;
    error.code = "WORKSPACE_NOT_FOUND";
    throw error;
  }
  return updated;
}

export async function startMemoryDatabase(dbName = "subscript") {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Refusing to start mongodb-memory-server in production");
  }
  const { MongoMemoryReplSet } = await import("mongodb-memory-server");
  const replSet = await MongoMemoryReplSet.create({
    replSet: { count: 1, storageEngine: "wiredTiger" },
    instanceOpts: [{ dbName }],
  });
  const uri = replSet.getUri(dbName);
  await mongoose.connect(uri, { dbName, serverSelectionTimeoutMS: 20000 });
  return { uri, stop: async () => replSet.stop() };
}

export { mongoose };
