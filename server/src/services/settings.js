import { Setting } from "@subscript/shared/models";
import { DEFAULT_SETTINGS } from "@subscript/shared/models/workspace";

export async function getSetting(key, fallback = null) {
  const doc = await Setting.findOne({ key }).lean();
  if (doc && doc.value !== null && doc.value !== undefined) return doc.value;
  if (key in DEFAULT_SETTINGS) return DEFAULT_SETTINGS[key];
  return fallback;
}

export async function setSetting(key, value, updatedBy = null) {
  return Setting.findOneAndUpdate(
    { key },
    { $set: { value, updatedBy } },
    { returnDocument: "after", upsert: true }
  ).lean();
}

export async function listSettings() {
  const docs = await Setting.find().lean();
  return { ...DEFAULT_SETTINGS, ...Object.fromEntries(docs.map((doc) => [doc.key, doc.value])) };
}
