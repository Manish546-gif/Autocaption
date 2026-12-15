import { connectDatabase } from "@subscript/shared/db";
import { config, isProduction } from "./config.js";

const LOCAL_URI = "mongodb://127.0.0.1:27017/subscript?directConnection=true";

export async function connect() {
  const uri = config.mongoUri || (isProduction ? "" : LOCAL_URI);
  if (!uri) throw new Error("MONGODB_URI is required in production");
  const retrySeconds = isProduction ? 0 : 150;
  const connection = await connectDatabase({ uri, dbName: config.mongoDb, retrySeconds });
  console.log(`[db] connected to ${config.mongoDb}`);
  return connection;
}

export function isLocalMongo() {
  return !config.mongoUri;
}
