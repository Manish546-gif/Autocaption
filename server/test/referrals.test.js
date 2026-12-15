import { describe, it, expect } from "vitest";
import { Referral, TokenLedger, User, Workspace } from "@subscript/shared/models";
import { setupTestDb, client, csrf, registerUser } from "./helpers.js";
import { adminRewardReferral, adminRejectReferral } from "../src/services/referrals.js";
import { getBalanceSeconds } from "../src/services/ledger.js";

setupTestDb();

async function identity(email) {
  const user = await User.findOne({ email }).lean();
  const workspace = await Workspace.findOne({ ownerId: user._id }).lean();
  return { user, workspace };
}

describe("referral rewards", () => {
  it("blocks self-referral and unknown codes", async () => {
    const agent = client();
    const result = await registerUser(agent, { email: "self@example.com", name: "Self" });
    const own = await csrf(agent.post("/api/referrals/apply")).send({ code: result.user.referralCode });
    expect(own.status).toBe(400);
    expect(own.body.error.code).toBe("REFERRAL_SELF");

    const unknown = await csrf(agent.post("/api/referrals/apply")).send({ code: "NOPE-NOPE" });
    expect(unknown.status).toBe(404);
    expect(unknown.body.error.code).toBe("REFERRAL_INVALID");
  });

  it("credits both sides exactly once when an admin rewards a referral", async () => {
    const referrerAgent = client();
    const referredAgent = client();
    const referrer = await registerUser(referrerAgent, { email: "referrer@example.com", name: "Ref" });
    await registerUser(referredAgent, { email: "referred@example.com", name: "Rfd" });

    const applied = await csrf(referredAgent.post("/api/referrals/apply")).send({
      code: referrer.user.referralCode,
    });
    expect(applied.status).toBe(200);

    const referral = await Referral.findOne({ code: referrer.user.referralCode }).lean();
    expect(referral.status).toBe("pending");

    const beforeReferrer = await getBalanceSeconds((await identity("referrer@example.com")).workspace._id);
    const beforeReferred = await getBalanceSeconds((await identity("referred@example.com")).workspace._id);

    const admin = { _id: "00000000-0000-4000-8000-0000000000ad", role: "super_admin" };
    const rewarded = await adminRewardReferral(admin, referral._id, "Goodwill referral");
    expect(rewarded.alreadyRewarded).toBe(false);
    expect(rewarded.referral.status).toBe("rewarded");

    const afterReferrer = await getBalanceSeconds((await identity("referrer@example.com")).workspace._id);
    const afterReferred = await getBalanceSeconds((await identity("referred@example.com")).workspace._id);
    const rewardSeconds = rewarded.referral.rewardSecondsReferrer;
    expect(afterReferrer - beforeReferrer).toBe(rewardSeconds);
    expect(afterReferred - beforeReferred).toBe(rewardSeconds);

    // A second payout must not mint anything.
    const again = await adminRewardReferral(admin, referral._id, "Duplicate attempt");
    expect(again.alreadyRewarded).toBe(true);
    expect(await getBalanceSeconds((await identity("referrer@example.com")).workspace._id)).toBe(afterReferrer);
    expect(await getBalanceSeconds((await identity("referred@example.com")).workspace._id)).toBe(afterReferred);

    expect(
      await TokenLedger.countDocuments({ referralId: referral._id, kind: "referral" })
    ).toBe(2);
  });

  it("rejects a referral without paying it out", async () => {
    const referrerAgent = client();
    const referredAgent = client();
    const referrer = await registerUser(referrerAgent, { email: "reject-referrer@example.com", name: "Ref" });
    await registerUser(referredAgent, { email: "reject-referred@example.com", name: "Rfd" });
    await csrf(referredAgent.post("/api/referrals/apply")).send({ code: referrer.user.referralCode });

    const referral = await Referral.findOne({ code: referrer.user.referralCode }).lean();
    const before = await getBalanceSeconds((await identity("reject-referrer@example.com")).workspace._id);

    const admin = { _id: "00000000-0000-4000-8000-0000000000ad", role: "super_admin" };
    const rejected = await adminRejectReferral(admin, referral._id, "Fraudulent sign-up");
    expect(rejected.referral.status).toBe("rejected");

    expect(await getBalanceSeconds((await identity("reject-referrer@example.com")).workspace._id)).toBe(before);
    expect(
      await TokenLedger.countDocuments({ referralId: referral._id, kind: "referral" })
    ).toBe(0);
  });
});
