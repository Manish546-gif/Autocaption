import "dotenv/config";
import { createHash, randomBytes } from "node:crypto";
import { writeFileSync, mkdirSync } from "node:fs";
import bcrypt from "bcryptjs";
import { connect, close, db } from "../packages/db";
import { provision } from "../packages/services/billing";

async function main() {
  const uri = new URL(process.env.MONGO_URI || "");
  if (uri.protocol !== "mongodb+srv:" || uri.pathname !== "/autocaption_review")
    throw Error("Expected the dedicated Atlas autocaption_review database.");
  const email = "reviewer@studio.example";
  await connect();
  try {
    if (await db.users.findOne({ email }))
      throw Error("Reviewer already provisioned.");
    const pass = randomBytes(18).toString("base64url");
    const password = await bcrypt.hash(
      createHash("sha256").update(pass).digest("hex"),
      12,
    );
    mkdirSync(".local", { recursive: true });
    writeFileSync(".local/hosted-reviewer.txt", [email, pass].join("\n"), {
      flag: "wx",
      mode: 0o600,
    });
    await provision({ email, password });
    console.log(
      "Reviewer created. Credentials saved in .local/hosted-reviewer.txt",
    );
  } finally {
    await close();
  }
}
main().catch(() => {
  console.error(
    "Could not provision the reviewer. Check Atlas connectivity, the review database and whether the account or credential file already exists.",
  );
  process.exitCode = 1;
});
