import crypto from "node:crypto";
import PDFDocument from "pdfkit";
import { withTransaction } from "@subscript/shared/db";
import {
  Coupon,
  Order,
  Pack,
  PaymentEvent,
  Redemption,
  Referral,
  TokenLedger,
  TokenReservation,
  User,
  Workspace,
  Gift,
} from "@subscript/shared/models";
import { ORDER_STATUS, TOKEN_KINDS } from "@subscript/shared/constants";
import { formatInr } from "./email.js";
import { badRequest, conflict, notFound, forbidden } from "../errors.js";
import { getBalanceSeconds, getReservedSeconds, creditTokens, ledgerHistory } from "./ledger.js";
import { paymentsProvider, isMockPayments } from "../providers/payments.js";
import { storage } from "./storage.js";
import { notifyUser } from "./notify.js";
import { emailTemplates, sendEmail } from "./email.js";
import { recordAudit } from "./audit.js";
import { createGiftForOrder } from "./gifts.js";
import { qualifyReferral } from "./referrals.js";
import { config } from "../config.js";

export async function listPacks({ includeInactive = false } = {}) {
  const query = includeInactive ? {} : { active: true };
  return Pack.find(query).sort({ sort: 1, minutes: 1 }).lean();
}

export async function getPack(packId, { includeInactive = false } = {}) {
  const pack = await Pack.findById(packId).lean();
  if (!pack || (!includeInactive && !pack.active)) throw notFound("Pack not found", "PACK_NOT_FOUND");
  return pack;
}

export function serializePack(pack) {
  return {
    id: pack._id || pack.id,
    minutes: pack.minutes,
    pricePaise: pack.pricePaise,
    badge: pack.badge || null,
    description: pack.description || "",
    kind: pack.kind,
    active: pack.active,
    sort: pack.sort,
  };
}

export function serializeOrder(order) {
  return {
    id: order._id || order.id,
    kind: order.kind,
    minutes: order.minutes,
    amountPaise: order.amountPaise,
    discountPaise: order.discountPaise,
    totalPaise: order.totalPaise,
    status: order.status,
    invoiceNumber: order.invoiceNumber,
    paidAt: order.paidAt,
    refundedAt: order.refundedAt,
    createdAt: order.createdAt,
    provider: order.provider,
    giftId: order.giftId || null,
  };
}

function activeCouponQuery(code, now) {
  return {
    code: String(code).trim().toUpperCase(),
    active: true,
    $expr: { $lt: ["$usedCount", "$maxRedemptions"] },
    $and: [
      { $or: [{ startsAt: null }, { startsAt: { $lte: now } }] },
      { $or: [{ expiresAt: null }, { expiresAt: { $gt: now } }] },
    ],
  };
}

export function computeDiscount(coupon, pricePaise) {
  let discount =
    coupon.type === "percentage" ? Math.floor((pricePaise * coupon.value) / 100) : Number(coupon.value);
  if (coupon.maxDiscountPaise) discount = Math.min(discount, coupon.maxDiscountPaise);
  return Math.max(0, Math.min(pricePaise, discount));
}

export async function validateCoupon({ code, packId, userId }) {
  const pack = await getPack(packId);
  const coupon = await Coupon.findOne(activeCouponQuery(code, new Date())).lean();
  if (!coupon) throw badRequest("That code is invalid or has expired", undefined, "COUPON_INVALID");
  if (pack.pricePaise < (coupon.minOrderPaise || 0)) {
    throw badRequest("This pack does not meet the coupon minimum", undefined, "COUPON_MINIMUM");
  }
  if (userId) {
    const used = await Redemption.countDocuments({ couponId: coupon._id || coupon.id, userId, status: { $ne: "released" } });
    if (used >= coupon.perUserLimit) {
      throw badRequest("You have already used this code", undefined, "COUPON_USED");
    }
  }
  const discountPaise = computeDiscount(coupon, pack.pricePaise);
  return {
    code: coupon.code,
    description: coupon.description,
    discountPaise,
    totalPaise: Math.max(0, pack.pricePaise - discountPaise),
  };
}

async function reserveCouponUse({ coupon, userId, orderId, discountPaise }) {
  return withTransaction(async (session) => {
    const now = new Date();
    const updated = await Coupon.findOneAndUpdate(
      { _id: coupon._id || coupon.id, ...activeCouponQuery(coupon.code, now) },
      { $inc: { usedCount: 1 } },
      { session, returnDocument: "after" }
    );
    if (!updated) throw badRequest("That code is no longer available", undefined, "COUPON_INVALID");
    const used = await Redemption.countDocuments({
      couponId: coupon._id || coupon.id,
      userId,
      status: { $ne: "released" },
    }).session(session);
    if (used >= updated.perUserLimit) {
      throw badRequest("You have already used this code", undefined, "COUPON_USED");
    }
    await Redemption.create([{ couponId: coupon._id || coupon.id, userId, orderId, discountPaise }], { session });
    return updated;
  });
}

export async function releaseCouponUse(orderId) {
  const redemption = await Redemption.findOne({ orderId, status: "reserved" });
  if (!redemption) return false;
  await withTransaction(async (session) => {
    const updated = await Redemption.findOneAndUpdate(
      { _id: redemption._id || redemption.id, status: "reserved" },
      { $set: { status: "released" } },
      { session, returnDocument: "after" }
    );
    if (!updated) return;
    await Coupon.updateOne(
      { _id: redemption.couponId, usedCount: { $gt: 0 } },
      { $inc: { usedCount: -1 } },
      { session }
    );
  });
  return true;
}

export async function createOrder(user, workspace, input) {
  const pack = await getPack(input.packId);
  if (input.kind === "gift") {
    const recipient = String(input.gift?.recipientEmail || "").trim().toLowerCase();
    if (!recipient.includes("@")) throw badRequest("Recipient email is required for a gift", undefined, "GIFT_RECIPIENT");
    if (recipient === user.email) throw badRequest("You cannot send a gift to yourself", undefined, "GIFT_SELF");
  }
  let coupon = null;
  let discountPaise = 0;
  if (input.couponCode) {
    const validation = await validateCoupon({ code: input.couponCode, packId: pack._id || pack.id, userId: user._id });
    coupon = await Coupon.findOne({ code: validation.code });
    discountPaise = validation.discountPaise;
  }
  const totalPaise = Math.max(0, pack.pricePaise - discountPaise);
  const order = await Order.create({
    workspaceId: workspace._id || workspace.id,
    userId: user._id || user.id,
    packId: pack._id || pack.id,
    kind: input.kind || "tokens",
    minutes: pack.minutes,
    amountPaise: pack.pricePaise,
    discountPaise,
    totalPaise,
    couponId: coupon?._id || null,
    status: ORDER_STATUS.CREATED,
    provider: config.paymentsProvider,
    metadata:
      input.kind === "gift"
        ? {
            gift: {
              recipientEmail: String(input.gift?.recipientEmail || "").toLowerCase(),
              recipientName: input.gift?.recipientName || "",
              message: input.gift?.message || "",
            },
          }
        : {},
  });

  try {
    if (coupon) {
      await reserveCouponUse({
        coupon,
        userId: user._id || user.id,
        orderId: order._id || order.id,
        discountPaise,
      });
    }
    if (totalPaise < 1) {
      await markOrderPaid({
        order,
        paymentId: `free_${order._id}`,
        amountPaise: 0,
        currency: "INR",
        providerEventId: `free:${order._id}`,
        source: "free",
      });
      return {
        order: serializeOrder(await Order.findById(order._id).lean()),
        payment: { provider: "free", amount: 0, currency: "INR" },
      };
    }
    const provider = paymentsProvider();
    const providerOrder = await provider.createOrder({
      amountPaise: totalPaise,
      receipt: `order_${order._id.slice(0, 20)}`,
      notes: { orderId: order._id || order.id, packId: String(pack._id), userId: user._id },
    });
    order.provider = provider.name;
    order.providerOrderId = providerOrder.id;
    await order.save();
    return {
      order: serializeOrder(order.toObject()),
      payment: {
        provider: provider.name,
        keyId: provider.publicKey,
        providerOrderId: providerOrder.id,
        amountPaise: totalPaise,
        currency: "INR",
      },
    };
  } catch (error) {
    order.status = ORDER_STATUS.FAILED;
    order.failureReason = String(error.message || error).slice(0, 300);
    await order.save();
    await releaseCouponUse(order._id);
    throw error;
  }
}

async function generateInvoice(order, user) {
  if (order.invoiceKey) return order;
  const invoiceNumber = `SUB-${new Date().getFullYear()}-${String(order._id).slice(0, 8).toUpperCase()}`;
  const doc = new PDFDocument({ size: "A4", margin: 56, info: { Title: `Invoice ${invoiceNumber}` } });
  const chunks = [];
  const finished = new Promise((resolve, reject) => {
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
  });
  doc.fontSize(18).fillColor("#222222").text("SUBSCRIPT");
  doc.fontSize(9).fillColor("#6b6b6b").text("AI captions for video editors");
  doc.moveDown(2);
  doc.fontSize(12).fillColor("#222222").text(`Invoice ${invoiceNumber}`);
  doc.fontSize(9).fillColor("#6b6b6b").text(`Date: ${new Date().toISOString().slice(0, 10)}`);
  doc.text(`Billed to: ${user.name} <${user.email}>`);
  doc.moveDown();
  doc.fontSize(10).fillColor("#222222").text(`Caption minutes: ${order.minutes}`);
  doc.text(`Amount: ${formatInr(order.amountPaise)}`);
  if (order.discountPaise) doc.text(`Discount: -${formatInr(order.discountPaise)}`);
  doc.text(`Total paid: ${formatInr(order.totalPaise)}`);
  doc.moveDown();
  doc.fontSize(8).fillColor("#6b6b6b").text("Exports are free. Transcription minutes are charged per started minute.");
  doc.end();
  const buffer = await finished;
  const key = `invoices/${order._id}.pdf`;
  await storage.saveBuffer(key, buffer);
  order.invoiceNumber = invoiceNumber;
  order.invoiceKey = key;
  await order.save();
  return order;
}

export async function markOrderPaid({
  order,
  paymentId,
  amountPaise,
  currency = "INR",
  providerEventId,
  source = "provider",
  raw = {},
}) {
  const eventId = providerEventId || `${source}:${order._id}`;
  let event = await PaymentEvent.findOne({ providerEventId: eventId });
  if (event?.result === "processed") {
    return { order: await Order.findById(order._id).lean(), duplicate: true };
  }
  if (!event) {
    try {
      event = await PaymentEvent.create({
        provider: config.paymentsProvider,
        providerEventId: eventId,
        type: source === "webhook" ? "payment.captured" : "payment.verified",
        orderId: order._id || order.id,
        payloadHash: crypto.createHash("sha256").update(JSON.stringify(raw)).digest("hex"),
        result: "received",
      });
    } catch (error) {
      if (error.code === 11000) {
        event = await PaymentEvent.findOne({ providerEventId: eventId });
        if (event?.result === "processed") {
          return { order: await Order.findById(order._id).lean(), duplicate: true };
        }
      } else {
        throw error;
      }
    }
  }

  if (Number(amountPaise) !== Number(order.totalPaise)) {
    await PaymentEvent.updateOne({ _id: event._id }, { $set: { result: "amount_mismatch" } });
    throw badRequest("Payment amount does not match the order", undefined, "PAYMENT_AMOUNT_MISMATCH");
  }
  if (currency && currency !== "INR") {
    await PaymentEvent.updateOne({ _id: event._id }, { $set: { result: "currency_mismatch" } });
    throw badRequest("Unsupported payment currency", undefined, "PAYMENT_CURRENCY");
  }

  const updated = await Order.findOneAndUpdate(
    { _id: order._id || order.id, status: { $in: [ORDER_STATUS.CREATED, ORDER_STATUS.FAILED] } },
    {
      $set: {
        status: ORDER_STATUS.PAID,
        providerPaymentId: paymentId,
        paidAt: new Date(),
        failureReason: null,
      },
    },
    { returnDocument: "after" }
  );
  let paidOrder = updated;
  if (!paidOrder) {
    const current = await Order.findById(order._id).lean();
    if (current?.status === ORDER_STATUS.PAID) {
      await PaymentEvent.updateOne({ _id: event._id }, { $set: { result: "processed", processedAt: new Date() } });
      return { order: current, duplicate: true };
    }
    throw conflict("Order cannot be paid in its current state", "ORDER_STATE");
  }

  const buyer = await User.findById(paidOrder.userId).lean();
  const workspace = await Workspace.findById(paidOrder.workspaceId).lean();
  let gift = null;

  if (paidOrder.kind === "gift") {
    gift = await createGiftForOrder(paidOrder, buyer);
    paidOrder.giftId = gift.gift._id;
    await paidOrder.save();
  } else {
    await creditTokens({
      workspaceId: paidOrder.workspaceId,
      deltaSeconds: paidOrder.minutes * 60,
      kind: TOKEN_KINDS.PURCHASE,
      reason: `Purchased ${paidOrder.minutes} minutes`,
      orderId: paidOrder._id || paidOrder.id,
      idempotencyKey: `order:${paidOrder._id}`,
      metadata: { provider: config.paymentsProvider },
    });
  }

  await Redemption.updateOne({ orderId: paidOrder._id || paidOrder.id, status: "reserved" }, { $set: { status: "consumed" } });

  if (buyer) {
    await qualifyReferral({ buyer, order: paidOrder });
    paidOrder = await generateInvoice(paidOrder, buyer);
    await notifyUser({
      userId: buyer._id || buyer.id,
      workspaceId: paidOrder.workspaceId,
      type: "payment.succeeded",
      title: paidOrder.kind === "gift" ? "Gift sent" : `${paidOrder.minutes} minutes added`,
      body:
        paidOrder.kind === "gift"
          ? `Your gift code was emailed to ${gift?.gift?.recipientEmail || "the recipient"}.`
          : `Payment of ${formatInr(paidOrder.totalPaise)} received.`,
      link: paidOrder.kind === "gift" ? "/app/gifts" : "/app/billing",
      email: emailTemplates.receipt({
        name: buyer.name,
        orderNumber: paidOrder.invoiceNumber,
        packMinutes: paidOrder.minutes,
        totalPaise: paidOrder.totalPaise,
        link: `${config.publicSiteUrl}/app/billing`,
      }),
      emailPreference: "emailBilling",
    });
    if (workspace) {
      await sendGiftReceiptIfNeeded(paidOrder, buyer, workspace, gift);
    }
  }

  await PaymentEvent.updateOne(
    { _id: event._id },
    { $set: { result: "processed", processedAt: new Date() } }
  );
  return { order: await Order.findById(paidOrder._id).lean(), gift, duplicate: false };
}

async function sendGiftReceiptIfNeeded(order, buyer, workspace, gift) {
  if (!gift || order.kind !== "gift") return;
  await sendEmail({
    to: buyer.email,
    ...emailTemplates.receipt({
      name: buyer.name,
      orderNumber: order.invoiceNumber,
      packMinutes: order.minutes,
      totalPaise: order.totalPaise,
      link: `${config.publicSiteUrl}/app/billing`,
    }),
  });
}

export async function mockPay(user, orderId) {
  if (!isMockPayments() || config.isProduction) {
    throw forbidden("Mock payments are disabled");
  }
  const order = await Order.findOne({ _id: orderId, userId: user._id }).lean();
  if (!order) throw notFound("Order not found", "ORDER_NOT_FOUND");
  if (order.status === ORDER_STATUS.PAID) {
    return { order: serializeOrder(order), duplicate: true };
  }
  if (order.status !== ORDER_STATUS.CREATED) throw conflict("Order is not payable", "ORDER_STATE");
  const result = await markOrderPaid({
    order,
    paymentId: `mock_pay_${crypto.randomUUID().slice(0, 10)}`,
    amountPaise: order.totalPaise,
    currency: "INR",
    providerEventId: `mock-pay:${order._id}`,
    source: "mock",
  });
  const giftPayload = result.gift
    ? {
        id: result.gift.gift?._id || result.gift.gift?.id || null,
        code: result.gift.code || null,
        emailStatus: result.gift.emailStatus?.status || null,
      }
    : null;
  return {
    order: serializeOrder(await Order.findById(order._id).lean()),
    duplicate: result.duplicate,
    balanceSeconds: await getBalanceSeconds(order.workspaceId),
    gift: giftPayload,
  };
}

export async function verifyCheckout(user, payload) {
  const order = await Order.findOne({
    providerOrderId: payload.razorpay_order_id,
    userId: user._id || user.id,
  }).lean();
  if (!order) throw notFound("Order not found", "ORDER_NOT_FOUND");
  const provider = paymentsProvider();
  if (!provider.verifyCheckout || !provider.verifyCheckout(payload)) {
    throw badRequest("Payment signature is invalid", undefined, "PAYMENT_SIGNATURE");
  }
  const result = await markOrderPaid({
    order,
    paymentId: payload.razorpay_payment_id,
    amountPaise: order.totalPaise,
    currency: "INR",
    providerEventId: `checkout:${payload.razorpay_payment_id}`,
    source: "checkout",
    raw: payload,
  });
  return { order: serializeOrder(await Order.findById(order._id).lean()), duplicate: result.duplicate };
}

export async function handleWebhook({ rawBody, signature, eventIdHeader }) {
  const provider = paymentsProvider();
  if (!provider.verifyWebhook) throw badRequest("Webhooks are not enabled for this provider");
  if (!provider.verifyWebhook({ rawBody, signature })) {
    throw badRequest("Webhook signature verification failed", undefined, "WEBHOOK_SIGNATURE");
  }
  let body;
  try {
    body = JSON.parse(rawBody.toString("utf8"));
  } catch {
    throw badRequest("Webhook body is not JSON", undefined, "WEBHOOK_BODY");
  }
  const eventType = body.event;
  const entity =
    eventType === "order.paid"
      ? body.payload?.order?.entity
      : body.payload?.payment?.entity;
  if (!entity) return { ignored: true, reason: "no entity" };
  const providerOrderId = eventType === "order.paid" ? entity.id : entity.order_id;
  const paymentId = eventType === "order.paid" ? null : entity.id;
  const amountPaise = Number(entity.amount);
  if (!providerOrderId) return { ignored: true, reason: "no order" };
  const order = await Order.findOne({ providerOrderId }).lean();
  if (!order) return { ignored: true, reason: "unknown order" };
  if (!["payment.captured", "order.paid", "payment.authorized"].includes(eventType)) {
    return { ignored: true, reason: eventType };
  }
  if (eventType === "payment.authorized") {
    return { ignored: true, reason: "capture required" };
  }
  const eventId =
    eventIdHeader ||
    `${eventType}:${paymentId || providerOrderId}`;
  const result = await markOrderPaid({
    order,
    paymentId,
    amountPaise,
    currency: entity.currency || "INR",
    providerEventId: eventId,
    source: "webhook",
    raw: body,
  });
  return { received: true, duplicate: result.duplicate, orderId: order._id };
}

export async function createOrUpdatePack(admin, input, packId = null) {
  const payload = { ...input, updatedBy: admin._id };
  const pack = packId
    ? await Pack.findOneAndUpdate({ _id: packId }, { $set: payload }, { returnDocument: "after" }).lean()
    : await Pack.create(payload);
  if (!pack) throw notFound("Pack not found", "PACK_NOT_FOUND");
  return pack;
}

export async function billingSummary(user, workspace) {
  const [packs, orders, balanceSeconds, reservedSeconds, ledger] = await Promise.all([
    listPacks(),
    Order.find({ userId: user._id }).sort({ createdAt: -1 }).limit(20).lean(),
    getBalanceSeconds(workspace._id),
    getReservedSeconds(workspace._id),
    ledgerHistory(workspace._id, { limit: 20 }),
  ]);
  return {
    balanceSeconds,
    reservedSeconds,
    packs: packs.map(serializePack),
    orders: orders.map(serializeOrder),
    ledger: ledger.map((entry) => ({
      id: entry._id || entry.id,
      deltaSeconds: entry.deltaSeconds,
      kind: entry.kind,
      reason: entry.reason,
      createdAt: entry.createdAt,
    })),
  };
}

export async function orderHistory(user) {
  const orders = await Order.find({ userId: user._id }).sort({ createdAt: -1 }).limit(50).lean();
  return orders.map(serializeOrder);
}

export async function invoiceForOrder(user, orderId) {
  const order = await Order.findOne({ _id: orderId, userId: user._id }).lean();
  if (!order) throw notFound("Order not found", "ORDER_NOT_FOUND");
  if (!order.invoiceKey) throw notFound("Invoice is not ready", "INVOICE_NOT_READY");
  return { url: await storage.signedUrl(order.invoiceKey, 900), invoiceNumber: order.invoiceNumber };
}

/**
 * Admin-scoped invoice access: an administrator can open any order's invoice,
 * but only through a short-lived signed URL. Buyer-scoped access stays on
 * `invoiceForOrder`.
 */
export async function adminInvoiceForOrder(orderId) {
  const order = await Order.findById(orderId).lean();
  if (!order) throw notFound("Order not found", "ORDER_NOT_FOUND");
  if (!order.invoiceKey) throw notFound("Invoice is not ready", "INVOICE_NOT_READY");
  return { url: await storage.signedUrl(order.invoiceKey, 900), invoiceNumber: order.invoiceNumber };
}

export async function refundOrder(admin, orderId, reason) {
  const order = await Order.findById(orderId);
  if (!order) throw notFound("Order not found", "ORDER_NOT_FOUND");
  if (order.status !== ORDER_STATUS.PAID) throw conflict("Only paid orders can be refunded", "ORDER_STATE");
  const provider = paymentsProvider();
  let providerRefund = null;
  if (order.providerPaymentId && !isMockPayments()) {
    providerRefund = await provider.refund(order.providerPaymentId, order.totalPaise);
  }
  order.status = ORDER_STATUS.REFUNDED;
  order.refundedAt = new Date();
  order.refundReason = reason;
  order.refundedBy = admin._id;
  await order.save();

  if (order.kind === "gift") {
    const gift = await Gift.findOne({ orderId: order._id });
    if (gift && gift.status === "sent") {
      gift.status = "revoked";
      await gift.save();
    }
  } else {
    const balance = await getBalanceSeconds(order.workspaceId);
    const deduct = Math.min(balance, order.minutes * 60);
    if (deduct > 0) {
      await creditTokens({
        workspaceId: order.workspaceId,
        deltaSeconds: -deduct,
        kind: TOKEN_KINDS.REFUND,
        reason: `Refund ${order._id}`,
        orderId: order._id || order.id,
        adminId: admin._id || admin.id,
        idempotencyKey: `refund:${order._id}`,
      });
    }
  }
  await recordAudit({
    actor: admin,
    action: "order.refunded",
    entityType: "order",
    entityId: order._id || order.id,
    reason,
    metadata: { providerRefund: providerRefund?.id || null, totalPaise: order.totalPaise },
  });
  return serializeOrder(order.toObject());
}

export async function adminOrders({ page = 1, limit = 20, status, q }) {
  const query = {};
  if (status) query.status = status;
  if (q) query._id = { $regex: String(q).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" };
  const [items, total] = await Promise.all([
    Order.find(query).sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Order.countDocuments(query),
  ]);
  return { items: items.map(serializeOrder), total, page, limit };
}

export async function referralOrderCheck(buyerId) {
  return Referral.findOne({ referredUserId: buyerId }).lean();
}

export async function ledgerForAdmin(workspaceId, limit = 50) {
  return TokenLedger.find({ workspaceId }).sort({ createdAt: -1 }).limit(limit).lean();
}

export async function reservationsForAdmin(workspaceId) {
  return TokenReservation.find({ workspaceId }).sort({ createdAt: -1 }).limit(50).lean();
}
