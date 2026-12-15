import mongoose from "mongoose";
import * as models from "@subscript/shared/models";
import { connect } from "../db.js";
import { disconnectDatabase } from "@subscript/shared/db";

/**
 * Creates/repairs collection indexes declared on the Mongoose schemas.
 * Safe to run repeatedly; production runs this during deploy before traffic.
 */
async function main() {
  await connect();
  const results = [];
  for (const [name, model] of Object.entries(models)) {
    if (!model || typeof model.syncIndexes !== "function") continue;
    try {
      await model.syncIndexes();
      results.push({ model: name, ok: true });
    } catch (error) {
      results.push({ model: name, ok: false, error: error.message });
    }
  }
  for (const result of results) {
    console.log(`[indexes] ${result.model} ${result.ok ? "ok" : `failed: ${result.error}`}`);
  }
  await disconnectDatabase();
  if (results.some((result) => !result.ok)) process.exit(1);
  console.log(`[indexes] ${mongoose.connection.name} synced`);
}

main().catch(async (error) => {
  console.error("[indexes] failed", error);
  await disconnectDatabase().catch(() => null);
  process.exit(1);
});
