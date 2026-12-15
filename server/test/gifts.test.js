import { describe, it, expect } from "vitest";
import { Gift, Pack, TokenLedger, User, Workspace } from "@subscript/shared/models";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";
import { sendGift, redeemGift, redeemGiftById, listReceivedGifts, revokeGift } from "../src/services/gifts.js";
import { getBalanceSeconds } from "../src/services/ledger.js";

setupTestDb();

async function identity(email) {
  const user = await User.findOne({ email }).lean();
  const workspace = await Workspace.findOne({ ownerId: user._id }).lean();
  return { user, workspace };
}

describe("gift redemption", () => {
  it("moves minutes once and stores only a hash of the code", async () => {
    const senderAgent = client();
    const receiverAgent = client();
    await registerUser(senderAgent, { email: "sender@example.com", name: "Sender" });
    await registerUser(receiverAgent, { email: "receiver@example.com", name: "Receiver" });
    const sender = await identity("sender@example.com");
    const receiver = await identity("receiver@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "receiver@example.com",
      recipientName: "Receiver",
      minutes: 5,
      message: "For your next cut",
    });
    expect(sent.code).toMatch(/^SUB-[A-Z0-9]{4}-[A-Z0-9]{4}$/);
    expect(sent.emailStatus).toBe("sent");
    expect(await getBalanceSeconds(sender.workspace._id)).toBe(900);

    const stored = await Gift.findById(sent.gift.id).lean();
    expect(stored.codeHash).toHaveLength(64);
    expect(JSON.stringify(stored)).not.toContain(sent.code.replaceAll("-", ""));

    const redeemed = await redeemGift(receiver.user, { code: sent.code });
    expect(redeemed.gift.status).toBe("redeemed");
    expect(await getBalanceSeconds(receiver.workspace._id)).toBe(1500);

    await expect(redeemGift(receiver.user, { code: sent.code })).rejects.toMatchObject({
      status: 409,
      code: "GIFT_ALREADY_REDEEMED",
    });
    const ledgerCount = await (await import("@subscript/shared/models")).TokenLedger.countDocuments({
      workspaceId: receiver.workspace._id,
      kind: "gift_received",
    });
    expect(ledgerCount).toBe(1);
  });

  it("allows exactly one winner under concurrent redemption", async () => {
    const senderAgent = client();
    const receiverAgent = client();
    await registerUser(senderAgent, { email: "race-sender@example.com" });
    await registerUser(receiverAgent, { email: "race-receiver@example.com" });
    const sender = await identity("race-sender@example.com");
    const receiver = await identity("race-receiver@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "race-receiver@example.com",
      minutes: 3,
    });
    const results = await Promise.allSettled([
      redeemGift(receiver.user, { code: sent.code }),
      redeemGift(receiver.user, { code: sent.code }),
    ]);
    const fulfilled = results.filter((result) => result.status === "fulfilled");
    const rejected = results.filter((result) => result.status === "rejected");
    expect(fulfilled).toHaveLength(1);
    expect(rejected).toHaveLength(1);
    expect(await getBalanceSeconds(receiver.workspace._id)).toBe(1200 + 180);
    const stored = await Gift.findById(sent.gift.id).lean();
    expect(stored.status).toBe("redeemed");
  });

  it("rejects a different email than the gift recipient", async () => {
    const senderAgent = client();
    const wrongAgent = client();
    await registerUser(senderAgent, { email: "mismatch-sender@example.com" });
    await registerUser(wrongAgent, { email: "wrong@example.com" });
    const sender = await identity("mismatch-sender@example.com");
    const wrong = await identity("wrong@example.com");
    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "someone-else@example.com",
      minutes: 2,
    });
    await expect(redeemGift(wrong.user, { code: sent.code })).rejects.toMatchObject({
      status: 403,
      code: "GIFT_RECIPIENT_MISMATCH",
    });
  });

  it("refuses expired and revoked gifts", async () => {
    const senderAgent = client();
    const receiverAgent = client();
    await registerUser(senderAgent, { email: "expiry-sender@example.com" });
    await registerUser(receiverAgent, { email: "expiry-receiver@example.com" });
    const sender = await identity("expiry-sender@example.com");
    const receiver = await identity("expiry-receiver@example.com");
    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "expiry-receiver@example.com",
      minutes: 1,
    });
    await Gift.updateOne({ _id: sent.gift.id }, { $set: { expiresAt: new Date(Date.now() - 1000) } });
    await expect(redeemGift(receiver.user, { code: sent.code })).rejects.toMatchObject({ code: "GIFT_EXPIRED" });

    const second = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "expiry-receiver@example.com",
      minutes: 1,
    });
    await Gift.updateOne({ _id: second.gift.id }, { $set: { status: "revoked" } });
    await expect(redeemGift(receiver.user, { code: second.code })).rejects.toMatchObject({ code: "GIFT_REVOKED" });
  });

  it("does not let users create tokens by redeeming a made-up gift code", async () => {
    const agent = client();
    await registerUser(agent, { email: "fake-gift@example.com" });
    const result = await (await import("./helpers.js")).csrf(agent.post("/api/gifts/redeem")).send({
      code: "SUB-AAAA-BBBB",
    });
    expect(result.status).toBe(404);
    const me = await agent.get("/api/tokens");
    expect(me.body.balanceSeconds).toBe(1200);
  });
});

describe("gift redemption from the received list", () => {
  it("credits the balance when the recipient redeems by id, without the code", async () => {
    const senderAgent = client();
    const receiverAgent = client();
    await registerUser(senderAgent, { email: "byid-sender@example.com", name: "Sender" });
    await registerUser(receiverAgent, { email: "byid-receiver@example.com", name: "Receiver" });
    const sender = await identity("byid-sender@example.com");
    const receiver = await identity("byid-receiver@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "byid-receiver@example.com",
      minutes: 7,
    });

    const redeemed = await redeemGiftById(receiver.user, sent.gift.id);
    expect(redeemed.gift.status).toBe("redeemed");
    expect(redeemed.balanceSeconds).toBe(1200 + 420);
    expect(await getBalanceSeconds(receiver.workspace._id)).toBe(1620);
    expect(
      await TokenLedger.countDocuments({
        workspaceId: receiver.workspace._id,
        giftId: sent.gift.id,
        kind: "gift_received",
      })
    ).toBe(1);
  });

  it("never credits the same gift twice", async () => {
    const senderAgent = client();
    const receiverAgent = client();
    await registerUser(senderAgent, { email: "twice-sender@example.com" });
    await registerUser(receiverAgent, { email: "twice-receiver@example.com" });
    const sender = await identity("twice-sender@example.com");
    const receiver = await identity("twice-receiver@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "twice-receiver@example.com",
      minutes: 4,
    });

    await redeemGiftById(receiver.user, sent.gift.id);
    await expect(redeemGiftById(receiver.user, sent.gift.id)).rejects.toMatchObject({
      status: 409,
      code: "GIFT_ALREADY_REDEEMED",
    });
    expect(await getBalanceSeconds(receiver.workspace._id)).toBe(1440);
  });

  it("refuses a gift that was sent to somebody else", async () => {
    const senderAgent = client();
    const strangerAgent = client();
    await registerUser(senderAgent, { email: "foreign-sender@example.com" });
    await registerUser(strangerAgent, { email: "foreign-stranger@example.com" });
    const sender = await identity("foreign-sender@example.com");
    const stranger = await identity("foreign-stranger@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "foreign-owner@example.com",
      minutes: 6,
    });

    await expect(redeemGiftById(stranger.user, sent.gift.id)).rejects.toMatchObject({
      status: 403,
      code: "GIFT_RECIPIENT_MISMATCH",
    });
    expect(await getBalanceSeconds(stranger.workspace._id)).toBe(1200);
  });

  it("exposes the redeem-by-id route and keeps the recipient's balance in sync", async () => {
    const senderAgent = client();
    const receiverAgent = client();
    await registerUser(senderAgent, { email: "route-sender@example.com", name: "Sender" });
    await registerUser(receiverAgent, { email: "route-receiver@example.com" });
    const sender = await identity("route-sender@example.com");
    const receiver = await identity("route-receiver@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "route-receiver@example.com",
      minutes: 9,
    });

    const received = await listReceivedGifts(receiver.user);
    expect(received.map((gift) => gift.id)).toContain(sent.gift.id);
    expect(received.find((gift) => gift.id === sent.gift.id).senderName).toBe("Sender");

    const result = await csrf(receiverAgent.post(`/api/gifts/${sent.gift.id}/redeem`)).send({});
    expect(result.status).toBe(200);
    expect(result.body.gift.status).toBe("redeemed");

    const tokens = await receiverAgent.get("/api/tokens");
    expect(tokens.body.balanceSeconds).toBe(1740);
  });

  it("shows an expired gift as expired instead of sent", async () => {
    const senderAgent = client();
    const receiverAgent = client();
    await registerUser(senderAgent, { email: "stale-sender@example.com" });
    await registerUser(receiverAgent, { email: "stale-receiver@example.com" });
    const sender = await identity("stale-sender@example.com");
    const receiver = await identity("stale-receiver@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "stale-receiver@example.com",
      minutes: 2,
    });
    await Gift.updateOne({ _id: sent.gift.id }, { $set: { expiresAt: new Date(Date.now() - 1000) } });

    const received = await listReceivedGifts(receiver.user);
    expect(received.find((gift) => gift.id === sent.gift.id).status).toBe("expired");
    await expect(redeemGiftById(receiver.user, sent.gift.id)).rejects.toMatchObject({ code: "GIFT_EXPIRED" });
  });
});

describe("gift revocation", () => {
  it("returns balance-funded gift minutes to the sender", async () => {
    const senderAgent = client();
    await registerUser(senderAgent, { email: "revoke-sender@example.com" });
    const sender = await identity("revoke-sender@example.com");

    const sent = await sendGift(sender.user, sender.workspace, {
      recipientEmail: "revoke-receiver@example.com",
      minutes: 5,
    });
    expect(await getBalanceSeconds(sender.workspace._id)).toBe(900);

    const revoked = await revokeGift(sender.user, sender.workspace, sent.gift.id);
    expect(revoked.ok).toBe(true);
    expect(revoked.refundedToBalance).toBe(true);
    expect(await getBalanceSeconds(sender.workspace._id)).toBe(1200);

    const release = await TokenLedger.findOne({
      workspaceId: sender.workspace._id,
      giftId: sent.gift.id,
      kind: "release",
    }).lean();
    expect(release.deltaSeconds).toBe(300);
  });

  it("never mints tokens when a paid gift is revoked", async () => {
    const agent = client();
    await registerUser(agent, { email: "paid-revoke@example.com" });
    const pack = await Pack.findOne({ kind: "gift", active: true }).lean();

    const created = await csrf(agent.post("/api/gifts")).send({
      packId: pack._id || pack.id,
      recipientEmail: "paid-receiver@example.com",
      recipientName: "Receiver",
      message: "Enjoy",
    });
    expect(created.status).toBe(201);
    expect(created.body.payment.provider).toBe("mock");

    const paid = await csrf(agent.post(`/api/orders/${created.body.order.id}/mock-pay`)).send({});
    expect(paid.status).toBe(200);
    expect(paid.body.gift.code).toMatch(/^SUB-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

    // The purchased minutes belong to the gift, not to the buyer's balance.
    const before = await agent.get("/api/tokens");
    expect(before.body.balanceSeconds).toBe(1200);

    const gift = await Gift.findOne({ recipientEmail: "paid-receiver@example.com" }).lean();
    const revoked = await csrf(agent.post(`/api/gifts/${gift._id}/revoke`)).send({});
    expect(revoked.status).toBe(200);
    expect(revoked.body.refundedToBalance).toBe(false);

    const after = await agent.get("/api/tokens");
    expect(after.body.balanceSeconds).toBe(1200);
    expect(
      await TokenLedger.countDocuments({ workspaceId: gift.workspaceId, giftId: gift._id, kind: "release" })
    ).toBe(0);
  });
});
