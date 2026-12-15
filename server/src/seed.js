import { fileURLToPath } from "node:url";
import { Pack, Profile, Role, Setting, User, Workspace } from "@subscript/shared/models";
import { DEFAULT_SETTINGS, ROLE_SEED } from "@subscript/shared/models";
import { config } from "./config.js";
import { hashPassword } from "./services/auth.js";
import { creditWelcome } from "./services/ledger.js";

const PACKS = [
  { minutes: 100, pricePaise: 49900, description: "For a week of shorts", sort: 1, kind: "tokens" },
  { minutes: 300, pricePaise: 119900, badge: "Most popular", description: "One client, one month", sort: 2, kind: "tokens" },
  { minutes: 600, pricePaise: 199900, description: "For busy edit weeks", sort: 3, kind: "tokens" },
  { minutes: 1200, pricePaise: 349900, badge: "Best value", description: "Studio retainer volume", sort: 4, kind: "tokens" },
  { minutes: 100, pricePaise: 49900, description: "Gift a friend 100 minutes", sort: 1, kind: "gift" },
  { minutes: 300, pricePaise: 119900, badge: "Most gifted", description: "Gift 300 minutes", sort: 2, kind: "gift" },
  { minutes: 600, pricePaise: 199900, description: "Gift 600 minutes", sort: 3, kind: "gift" },
];

async function upsertAdmin({ email, password, name, role = "super_admin" }) {
  if (!email || !password) return null;
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) return existing;
  const passwordHash = await hashPassword(password);
  const user = await User.create({
    email: email.toLowerCase(),
    name,
    passwordHash,
    role,
    emailVerified: true,
    acceptedTermsAt: new Date(),
    referralCode: `ADMIN${Date.now().toString(36).toUpperCase().slice(-5)}`,
  });
  await Profile.create({ userId: user._id, studioName: "SUBSCRIPT" });
  await Workspace.create({ ownerId: user._id, name: "SUBSCRIPT admin" });
  return user;
}

export async function seedDefaults() {
  for (const role of ROLE_SEED) {
    await Role.updateOne({ key: role.key }, { $setOnInsert: role }, { upsert: true });
  }
  for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
    await Setting.updateOne({ key }, { $setOnInsert: { key, value } }, { upsert: true });
  }
  for (const pack of PACKS) {
    await Pack.updateOne(
      { kind: pack.kind, minutes: pack.minutes },
      { $setOnInsert: { ...pack, active: true } },
      { upsert: true }
    );
  }
  const adminEmail = process.env.ADMIN_EMAIL || (config.isProduction ? "" : "admin@subscript.local");
  const adminPassword = process.env.ADMIN_PASSWORD || (config.isProduction ? "" : "SubscriptAdmin123!");
  if (config.isProduction && !process.env.ADMIN_EMAIL) {
    console.log("[seed] no ADMIN_EMAIL set; create the first admin with ADMIN_EMAIL and ADMIN_PASSWORD");
    return;
  }
  const admin = await upsertAdmin({
    email: adminEmail,
    password: adminPassword,
    name: process.env.ADMIN_NAME || "SUBSCRIPT Admin",
    role: process.env.ADMIN_ROLE || "super_admin",
  });
  if (admin && !config.isProduction && adminEmail === "admin@subscript.local") {
    console.log("[seed] local admin: admin@subscript.local / SubscriptAdmin123!");
  }
  console.log("[seed] defaults ready");
}

export async function seedDemoIfRequested() {
  if (!config.autoSeedDemo || config.isProduction) return null;
  const email = "demo@subscript.local";
  const existing = await User.findOne({ email });
  if (existing) return existing;
  const passwordHash = await hashPassword("DemoEditor123!");
  const user = await User.create({
    email,
    name: "Demo Editor",
    passwordHash,
    emailVerified: true,
    acceptedTermsAt: new Date(),
    referralCode: `DEMO${Date.now().toString(36).toUpperCase().slice(-5)}`,
  });
  await Profile.create({ userId: user._id, studioName: "Demo Studio" });
  const workspace = await Workspace.create({ ownerId: user._id, name: "Demo Studio" });
  await creditWelcome(workspace._id);
  console.log("[seed] demo editor: demo@subscript.local / DemoEditor123!");
  return user;
}

const isDirectRun = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isDirectRun) {
  const { connect } = await import("./db.js");
  const { disconnectDatabase } = await import("@subscript/shared/db");
  await connect();
  await seedDefaults();
  await seedDemoIfRequested();
  await disconnectDatabase();
  process.exit(0);
}
