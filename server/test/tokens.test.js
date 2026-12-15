import { describe, it, expect } from "vitest";
import { User, Workspace, TokenLedger, TokenReservation } from "@subscript/shared/models";
import { JOB_TYPES } from "@subscript/shared/constants";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";
import { getBalanceSeconds, reserveForJob, releaseReservation, chargeReservation } from "../src/services/ledger.js";

setupTestDb();

async function workspaceFor(email) {
  const user = await User.findOne({ email }).lean();
  const workspace = await Workspace.findOne({ ownerId: user._id }).lean();
  return { user, workspace };
}

describe("token ledger", () => {
  it("starts with the welcome grant and refuses idle reservations", async () => {
    const agent = client();
    await registerUser(agent, { email: "ledger@example.com" });
    const { workspace } = await workspaceFor("ledger@example.com");
    expect(await getBalanceSeconds(workspace._id)).toBe(1200);

    const jobA = "00000000-0000-4000-8000-000000000001";
    await reserveForJob({ workspaceId: workspace._id, jobId: jobA, seconds: 900 });
    expect(await getBalanceSeconds(workspace._id)).toBe(300);

    const jobB = "00000000-0000-4000-8000-000000000002";
    await expect(reserveForJob({ workspaceId: workspace._id, jobId: jobB, seconds: 600 })).rejects.toMatchObject({
      status: 402,
      code: "TOKENS_INSUFFICIENT",
    });
    expect(await TokenReservation.countDocuments({ workspaceId: workspace._id })).toBe(1);

    await chargeReservation(jobA);
    expect(await getBalanceSeconds(workspace._id)).toBe(300);

    const jobC = "00000000-0000-4000-8000-000000000004";
    await reserveForJob({ workspaceId: workspace._id, jobId: jobC, seconds: 300 });
    expect(await getBalanceSeconds(workspace._id)).toBe(0);
    await releaseReservation(jobC, { reason: "test release" });
    expect(await getBalanceSeconds(workspace._id)).toBe(300);

    const reservations = await TokenReservation.find({ workspaceId: workspace._id }).lean();
    expect(reservations.map((item) => item.status).sort()).toEqual(["charged", "released"]);
  });

  it("is append-only at the model layer", async () => {
    const agent = client();
    await registerUser(agent, { email: "append@example.com" });
    const { workspace } = await workspaceFor("append@example.com");
    const entry = await TokenLedger.findOne({ workspaceId: workspace._id }).lean();
    expect(entry).toBeTruthy();
    await expect(
      TokenLedger.updateOne({ _id: entry._id }, { $set: { deltaSeconds: 999999 } })
    ).rejects.toThrow(/append-only/);
    await expect(TokenLedger.deleteOne({ _id: entry._id })).rejects.toThrow(/append-only/);
    await expect(TokenLedger.findByIdAndUpdate(entry._id, { deltaSeconds: 5 })).rejects.toThrow(/append-only/);
    const after = await TokenLedger.findById(entry._id).lean();
    expect(after.deltaSeconds).toBe(entry.deltaSeconds);
  });

  it("blocks editors from creating tokens through admin routes", async () => {
    const agent = client();
    const me = await registerUser(agent, { email: "noadmin@example.com" });
    const before = await agent.get("/api/tokens");
    const attempt = await csrf(agent.post(`/api/admin/users/${me.user.id}/tokens`)).send({
      deltaSeconds: 999999,
      reason: "free money",
    });
    expect([401, 403, 404]).toContain(attempt.status);
    const after = await agent.get("/api/tokens");
    expect(after.body.balanceSeconds).toBe(before.body.balanceSeconds);

    const fabricated = await csrf(agent.post("/api/tokens")).send({ deltaSeconds: 999999 });
    expect(fabricated.status).toBe(404);
  });

  it("uses a unique job reservation even when queued twice", async () => {
    const agent = client();
    await registerUser(agent, { email: "dupe-job@example.com" });
    const { workspace } = await workspaceFor("dupe-job@example.com");
    const jobId = "00000000-0000-4000-8000-000000000003";
    const [first, second] = await Promise.all([
      reserveForJob({ workspaceId: workspace._id, jobId, seconds: 300 }),
      reserveForJob({ workspaceId: workspace._id, jobId, seconds: 300 }),
    ]);
    expect(String(first.jobId)).toBe(String(second.jobId));
    expect(await TokenReservation.countDocuments({ jobId })).toBe(1);
    expect(await getBalanceSeconds(workspace._id)).toBe(900);
  });

  it("keeps job types stable for the worker contract", () => {
    expect(JOB_TYPES.TRANSCRIBE).toBe("transcribe");
    expect(JOB_TYPES.EXPORT).toBe("export");
  });
});
