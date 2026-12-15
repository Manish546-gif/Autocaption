import mongoose from "mongoose";
import { randomUUID } from "node:crypto";

export const newId = () => randomUUID();

export const idField = Object.freeze({ type: String, default: newId });

export const baseSchemaOptions = Object.freeze({
  timestamps: true,
  versionKey: false,
  minimize: false,
  toJSON: {
    transform(_doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      return ret;
    },
  },
  toObject: {
    transform(_doc, ret) {
      ret.id = ret._id;
      delete ret._id;
      return ret;
    },
  },
});

export function registration(name, schema, collection) {
  return mongoose.models[name] || mongoose.model(name, schema, collection);
}

/**
 * Ledger and audit collections are append-only. Any update or delete through
 * Mongoose is rejected, and no route exposes one. This is deliberately strict:
 * corrections happen by adding a compensating entry, never by editing history.
 */
export function appendOnly(schema, label) {
  const block = function blockMutation() {
    throw new Error(`${label} is append-only and cannot be modified`);
  };
  schema.pre(
    ["updateOne", "updateMany", "findOneAndUpdate", "replaceOne", "deleteOne", "deleteMany", "findOneAndDelete", "findOneAndReplace"],
    block
  );
  schema.pre("save", function blockExisting() {
    if (this.isNew) return;
    throw new Error(`${label} is append-only and cannot be modified`);
  });
  schema.pre("insertMany", function allowInserts() {});
}

export function softDeleteFields() {
  return {
    deletedAt: { type: Date, default: null },
  };
}
