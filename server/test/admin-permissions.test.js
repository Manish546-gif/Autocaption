import { describe, it, expect } from "vitest";
import { Pack, User } from "@subscript/shared/models";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";

setupTestDb();

async function promote(email, role) {
  await User.updateOne({ email }, { $set: { role } });
}

describe("admin role boundaries", () => {
  it("keeps editors out of the admin console", async () => {
    const agent = client();
    await registerUser(agent, { email: "plain-editor@example.com" });
    const overview = await agent.get("/api/admin/overview");
    expect(overview.status).toBe(403);
    expect(overview.body.error.code).toBe("FORBIDDEN");
  });

  it("lets a support admin read but not change prices", async () => {
    const agent = client();
    await registerUser(agent, { email: "support@example.com" });
    await promote("support@example.com", "support_admin");

    const overview = await agent.get("/api/admin/overview");
    expect(overview.status).toBe(200);

    const pack = await Pack.findOne({ kind: "tokens", active: true }).lean();
    const price = pack.pricePaise;

    const forbidden = await csrf(agent.post("/api/admin/packs")).send({
      minutes: 10,
      pricePaise: 1,
      kind: "tokens",
      active: true,
      sort: 99,
    });
    expect(forbidden.status).toBe(403);
    expect(forbidden.body.error.code).toBe("FORBIDDEN");

    const unchanged = await Pack.findById(pack._id).lean();
    expect(unchanged.pricePaise).toBe(price);
  });

  it("keeps a support admin out of role changes", async () => {
    const agent = client();
    await registerUser(agent, { email: "support-role@example.com" });
    await promote("support-role@example.com", "support_admin");

    const target = await registerUser(client(), { email: "target@example.com" });
    const targetId = target.user.id;

    const response = await csrf(agent.patch(`/api/admin/users/${targetId}`)).send({
      role: "super_admin",
      reason: "trying to escalate",
    });
    expect(response.status).toBe(403);
    expect(response.body.error.code).toBe("FORBIDDEN");

    const stored = await User.findOne({ email: "target@example.com" }).lean();
    expect(stored.role).toBe("editor");
  });

  it("keeps a support admin out of the audit trail and refunds", async () => {
    const agent = client();
    await registerUser(agent, { email: "support-audit@example.com" });
    await promote("support-audit@example.com", "support_admin");

    const audit = await agent.get("/api/admin/audit-logs");
    expect(audit.status).toBe(403);

    const refund = await csrf(agent.post("/api/admin/orders/00000000-0000-4000-8000-000000000000/refund"))
      .send({ reason: "should be denied" });
    expect(refund.status).toBe(403);
  });

  it("lets a super admin change prices and writes an audit entry", async () => {
    const agent = client();
    await registerUser(agent, { email: "super@example.com" });
    await promote("super@example.com", "super_admin");

    const pack = await Pack.findOne({ kind: "tokens", active: true }).lean();
    const created = await csrf(agent.post("/api/admin/packs")).send({
      minutes: 15,
      pricePaise: 123400,
      description: "Support pack",
      kind: "tokens",
      active: true,
      sort: 12,
    });
    expect(created.status).toBe(201);
    expect(created.body.pack.pricePaise).toBe(123400);

    const audit = await agent.get("/api/admin/audit-logs?action=pack.created");
    expect(audit.status).toBe(200);
    expect(audit.body.items.length).toBeGreaterThan(0);
    expect(audit.body.items[0].actorRole).toBe("super_admin");
    expect(pack.active).toBe(true);
  });
});
