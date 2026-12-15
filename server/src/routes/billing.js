import { Router } from "express";
import {
  orderCreateSchema,
  couponValidateSchema,
  giftCreateSchema,
  giftFromBalanceSchema,
  giftRedeemSchema,
  paginationSchema,
} from "@subscript/shared";
import { requireAuth, redeemLimiter } from "../security.js";
import { validate, body, query } from "../middleware/validate.js";
import { getWorkspaceContext } from "../services/access.js";
import {
  listPacks,
  serializePack,
  createOrder,
  mockPay,
  verifyCheckout,
  handleWebhook,
  billingSummary,
  orderHistory,
  invoiceForOrder,
  validateCoupon,
} from "../services/billing.js";
import {
  sendGift,
  listSentGifts,
  listReceivedGifts,
  redeemGift,
  redeemGiftById,
  revokeGift,
  giftByCodePreview,
} from "../services/gifts.js";
import { referralConfig, applyReferralCode } from "../services/referrals.js";
import { getBalanceSeconds, getReservedSeconds, ledgerHistory } from "../services/ledger.js";

const router = Router();

router.post("/payments/webhook", async (req, res) => {
  const result = await handleWebhook({
    rawBody: req.rawBody || Buffer.from(JSON.stringify(req.body || {})),
    signature: req.get("x-razorpay-signature"),
    eventIdHeader: req.get("x-razorpay-event-id"),
  });
  res.json(result);
});

router.use(requireAuth);

router.get("/packs", async (_req, res) => {
  res.json({ items: (await listPacks()).map(serializePack) });
});

router.get("/billing/summary", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await billingSummary(req.user, workspace));
});

router.get("/billing/ledger", validate(paginationSchema, "query"), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ items: await ledgerHistory(workspace._id, { limit: query(req).limit }) });
});

router.get("/billing/orders", async (req, res) => {
  res.json({ items: await orderHistory(req.user) });
});

router.post("/orders", validate(orderCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.status(201).json(await createOrder(req.user, workspace, body(req)));
});

router.post("/orders/:id/mock-pay", async (req, res) => {
  res.json(await mockPay(req.user, req.params.id));
});

router.post("/payments/verify", async (req, res) => {
  res.json(await verifyCheckout(req.user, req.body || {}));
});

router.get("/orders/:id/invoice", async (req, res) => {
  res.json(await invoiceForOrder(req.user, req.params.id));
});

router.post("/coupons/validate", validate(couponValidateSchema), async (req, res) => {
  res.json(await validateCoupon({ ...body(req), userId: req.user._id }));
});

router.post("/gifts", validate(giftCreateSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  const input = body(req);
  const result = await createOrder(req.user, workspace, {
    packId: input.packId,
    kind: "gift",
    couponCode: input.couponCode,
    gift: {
      recipientEmail: input.recipientEmail,
      recipientName: input.recipientName,
      message: input.message,
    },
  });
  res.status(201).json(result);
});

router.post("/gifts/send", validate(giftFromBalanceSchema), async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.status(201).json(await sendGift(req.user, workspace, body(req)));
});

router.get("/gifts", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json({ items: await listSentGifts(req.user, workspace) });
});

router.get("/gifts/received", async (req, res) => {
  res.json({ items: await listReceivedGifts(req.user) });
});

router.get("/gifts/preview", async (req, res) => {
  const preview = await giftByCodePreview(req.query.code);
  if (!preview) return res.status(404).json({ error: { code: "GIFT_NOT_FOUND", message: "Gift code not found" } });
  res.json({ gift: preview });
});

router.post("/gifts/redeem", redeemLimiter, validate(giftRedeemSchema), async (req, res) => {
  res.json(await redeemGift(req.user, body(req)));
});

router.post("/gifts/:id/redeem", redeemLimiter, async (req, res) => {
  res.json(await redeemGiftById(req.user, req.params.id));
});

router.post("/gifts/:id/revoke", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  res.json(await revokeGift(req.user, workspace, req.params.id));
});

router.get("/referrals", async (req, res) => {
  res.json(await referralConfig(req.user));
});

router.post("/referrals/apply", async (req, res) => {
  res.json(await applyReferralCode(req.user, req.body?.code));
});

router.get("/tokens", async (req, res) => {
  const { workspace } = await getWorkspaceContext(req.user);
  const [balanceSeconds, reservedSeconds] = await Promise.all([
    getBalanceSeconds(workspace._id),
    getReservedSeconds(workspace._id),
  ]);
  res.json({ balanceSeconds, reservedSeconds, availableSeconds: Math.max(0, balanceSeconds - reservedSeconds) });
});

export default router;
