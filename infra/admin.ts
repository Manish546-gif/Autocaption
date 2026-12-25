import "dotenv/config";
import { connect, close, db } from "../packages/db";
import { z } from "zod";
async function main() {
  const [, , mode, id] = process.argv;
  if (!["local", "server"].includes(mode) || !id)
    throw Error("Use pnpm admin local email or pnpm admin server account-uuid");
  if (mode === "local")
    process.env.MONGO_URI =
      "mongodb://127.0.0.1:27431/studio?replicaSet=studio";
  await connect();
  try {
    const result = await db.users.updateOne(
      mode === "local"
        ? { email: z.email().parse(id.toLowerCase()) }
        : { _id: z.uuid().parse(id) },
      { $set: { role: "admin" } },
    );
    if (!result.matchedCount)
      throw Error("Sign in first and verify the account identifier");
    console.log("Admin enabled. Refresh the studio.");
  } finally {
    await close();
  }
}
main();
