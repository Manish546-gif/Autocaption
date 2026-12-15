import { describe, it, expect } from "vitest";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";

setupTestDb();

describe("authentication", () => {
  it("registers, sets an httpOnly session, and returns the workspace", async () => {
    const agent = client();
    const response = await csrf(agent.post("/api/auth/register")).send({
      name: "Test Editor",
      email: "login@example.com",
      password: "Password123!",
      acceptedTerms: true,
    });
    expect(response.status).toBe(201);
    const result = response.body;
    expect(result.user.email).toBe("login@example.com");
    expect(result.workspace.id).toBeTruthy();
    expect(result.balanceSeconds).toBe(1200);

    const cookies = response.headers["set-cookie"].join(";");
    expect(cookies).toContain("subscript_at=");
    expect(cookies).toContain("HttpOnly");

    const me = await agent.get("/api/auth/me");
    expect(me.status).toBe(200);
    expect(me.body.user.email).toBe("login@example.com");
  });

  it("rejects duplicate emails and bad passwords", async () => {
    const first = client();
    await registerUser(first, { email: "dupe@example.com" });

    const second = client();
    const duplicate = await csrf(second.post("/api/auth/register")).send({
      name: "Other",
      email: "dupe@example.com",
      password: "Password123!",
      acceptedTerms: true,
    });
    expect(duplicate.status).toBe(400);
    expect(duplicate.body.error.code).toBe("EMAIL_IN_USE");

    const wrong = await csrf(client().post("/api/auth/login")).send({
      email: "dupe@example.com",
      password: "NotThePassword1",
    });
    expect(wrong.status).toBe(401);
    expect(wrong.body.error.code).toBe("INVALID_CREDENTIALS");
  });

  it("logs in after logout and revokes the refresh session", async () => {
    const agent = client();
    await registerUser(agent, { email: "session@example.com" });
    await csrf(agent.post("/api/auth/logout")).send({});
    const afterLogout = await agent.get("/api/auth/me");
    expect(afterLogout.body.user).toBeNull();

    const login = await csrf(agent.post("/api/auth/login")).send({
      email: "session@example.com",
      password: "Password123!",
    });
    expect(login.status).toBe(200);
    const me = await agent.get("/api/auth/me");
    expect(me.body.user.email).toBe("session@example.com");
  });

  it("requires the CSRF header on cookie mutations", async () => {
    const agent = client();
    const response = await agent.post("/api/auth/login").send({
      email: "nobody@example.com",
      password: "Password123!",
    });
    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe("FORBIDDEN");
  });

  it("does not expose password hashes", async () => {
    const agent = client();
    const result = await registerUser(agent, { email: "hash@example.com" });
    expect(JSON.stringify(result)).not.toContain("passwordHash");
  });
});
