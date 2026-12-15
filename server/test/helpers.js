import request from "supertest";
import { beforeAll, afterAll, beforeEach } from "vitest";
import mongoose from "mongoose";
import { startMemoryDatabase, disconnectDatabase } from "@subscript/shared/db";
import { createApp } from "../src/app.js";
import { seedDefaults } from "../src/seed.js";

let replSet = null;

export function setupTestDb() {
  beforeAll(async () => {
    replSet = await startMemoryDatabase("subscript_test");
    await seedDefaults();
  }, 120000);

  afterAll(async () => {
    await disconnectDatabase();
    await replSet?.stop();
  }, 60000);

  beforeEach(async () => {
    const collections = await mongoose.connection.db.collections();
    for (const collection of collections) {
      await collection.deleteMany({});
    }
    await seedDefaults();
  });
}

export function client() {
  return request.agent(createApp());
}

export function csrf(req) {
  return req.set("x-requested-with", "subscript");
}

export async function registerUser(agent, { email, name = "Test Editor", password = "Password123!" }) {
  const response = await csrf(agent.post("/api/auth/register")).send({
    name,
    email,
    password,
    acceptedTerms: true,
  });
  if (response.status !== 201) {
    throw new Error(`register failed ${response.status}: ${JSON.stringify(response.body)}`);
  }
  return response.body;
}

export async function loginUser(agent, { email, password = "Password123!" }) {
  return csrf(agent.post("/api/auth/login")).send({ email, password });
}
