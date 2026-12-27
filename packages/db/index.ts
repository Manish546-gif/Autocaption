import mongoose, { type ClientSession } from "mongoose";
type MongoClient = ReturnType<typeof mongoose.connection.getClient>;
export const Render = mongoose.model(
  "Render",
  new mongoose.Schema({
    _id: { type: String, required: true },
    owner: { type: String, required: true },
    project: { type: String, required: true },
    asset: { type: String, required: true },
    created: { type: Date, default: Date.now },
    version: Number,
    transcript: String,
    start: Number,
    end: Number,
    ratio: String,
    size: Number,
    sourceHash: String,
  }).index({ owner: 1, project: 1, created: -1 }),
);
import type { Language, Quote, Transcript } from "../speech";
import type { CaptionDocument } from "../templates";
export class Problem extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
export function ensure(
  test: unknown,
  status: number,
  message: string,
): asserts test {
  if (!test) throw new Problem(status, message);
}
export function setting(name: string, fallback: number, min = 1) {
  const n = Number(process.env[name] ?? fallback);
  ensure(
    Number.isSafeInteger(n) && n >= min && n <= 2147483647,
    500,
    "Invalid server configuration",
  );
  return n;
}
export const local = () =>
  process.env.STUDIO_LOCAL === "1" && process.env.NODE_ENV !== "production";
export type Account = {
  _id: string;
  email: string;
  google?: string;
  password?: string;
  role: "admin" | "user";
  coins: number;
  created: Date;
};
export type Project = {
  _id: string;
  owner: string;
  key: string;
  name: string;
  type: string;
  size: number;
  created: Date;
  state: "pending" | "checking" | "ready" | "failed";
  duration?: number;
  hash?: string;
  thumbnail?: string;
  speechJob?: string;
  transcript?: string;
  editVersion?: number;
  source?: string;
  error?: string;
};
export type Job = {
  _id: string;
  project: string;
  owner: string;
  kind: "inspect" | "segment" | "transcribe" | "render" | "overview";
  atlas?: { prefix: string; cuts: number[]; audio: boolean; n: number };
  output?: import("../composition/output").Settings;
  maskKey?: string;
  maskProvider?: "modnet" | "veed";
  maskJob?: string;
  matte?: {
    sampling?: "presentation";
    previewBytes?: number;
    headroom?: number[];
    width: number;
    height: number;
    offsets: number[];
  };
  sourceHash?: string;
  baseTemplate?: CaptionDocument["template"];
  progress?: number;
  asset?: string;
  state: "queued" | "running" | "succeeded" | "failed" | "blocked";
  created: Date;
  attempt: number;
  cost: number;
  speech?: { language: Language; quote: Quote };
  stage?: string;
  submitted?: boolean;
  externalId?: string;
  lease?: Date;
  finished?: Date;
  error?: string;
};
type Entry = {
  _id: string;
  user: string;
  delta: number;
  balanceAfter?: number;
  reason: "signup" | "grant" | "charge" | "refund";
  job?: string;
  actor?: string;
  note?: string;
  created: Date;
};
let client: MongoClient;
function collections(c: MongoClient) {
  const d = c.db();
  return {
    users: d.collection<Account>("accounts"),
    userTemplates: d.collection<{
      _id: string;
      owner: string;
      created: Date;
      pack: import("../templates").StylePack;
    }>("userTemplates"),
    projects: d.collection<Project>("projects"),
    jobs: d.collection<Job>("jobs"),
    revisions: d.collection<{
      _id: string;
      owner: string;
      project: string;
      transcript: string;
      version: number;
      document: CaptionDocument;
      created: Date;
    }>("revisions"),
    transcripts: d.collection<Transcript>("transcripts"),
    ledger: d.collection<Entry>("ledger"),
    sessions: d.collection<{ _id: string; user: string; expires: Date }>(
      "sessions",
    ),
  };
}
export let db: ReturnType<typeof collections>;
export async function connect() {
  ensure(process.env.MONGO_URI, 500, "MONGO_URI required");
  await mongoose.connect(process.env.MONGO_URI);
  client = mongoose.connection.getClient();
  await Render.init();
  const hello = await client.db().command({ hello: 1 });
  ensure(
    hello.setName || hello.msg === "isdbgrid",
    500,
    "MongoDB transactions require a replica set",
  );
  db = collections(client);
  await Promise.all([
    db.userTemplates.createIndex(
      { owner: 1, "pack.name": 1 },
      { unique: true },
    ),
    db.users.createIndex({ email: 1 }, { unique: true }),
    db.users.createIndex({ google: 1 }, { unique: true, sparse: true }),
    db.sessions.createIndex({ expires: 1 }, { expireAfterSeconds: 0 }),
    db.projects.createIndex({ owner: 1, key: 1 }, { unique: true }),
    db.projects.createIndex({ owner: 1, created: -1 }),
    db.revisions.createIndex(
      { project: 1, transcript: 1, version: 1 },
      { unique: true },
    ),
    db.jobs.createIndex(
      { owner: 1, maskKey: 1 },
      {
        unique: true,
        partialFilterExpression: {
          kind: "segment",
          maskKey: { $exists: true },
          state: { $in: ["queued", "running", "succeeded"] },
        },
      },
    ),
    db.jobs.createIndex({ state: 1, lease: 1 }),
    db.jobs.createIndex({ created: -1 }),
    db.jobs.createIndex(
      { project: 1, kind: 1 },
      {
        unique: true,
        partialFilterExpression: {
          kind: "render",
          state: { $in: ["queued", "running"] },
        },
      },
    ),
    db.jobs.createIndex({ owner: 1, project: 1, kind: 1, created: -1 }),
    db.transcripts.createIndex({ owner: 1, project: 1, created: -1 }),
    db.ledger.createIndex({ user: 1, created: -1 }),
    db.ledger.createIndex(
      { job: 1, reason: 1 },
      { unique: true, partialFilterExpression: { job: { $exists: true } } },
    ),
  ]);
}
export const close = () => mongoose.disconnect();
export const transaction = <T>(fn: (s: ClientSession) => Promise<T>) =>
  client.withSession((s) =>
    s.withTransaction(fn, {
      readConcern: { level: "snapshot" },
      writeConcern: { w: "majority" },
    }),
  );
