import crypto from "node:crypto";
import { config } from "../config.js";

class MockPayments {
  constructor() {
    this.name = "mock";
    this.publicKey = null;
  }

  async createOrder({ amountPaise, receipt, notes }) {
    return {
      id: `mock_order_${crypto.randomUUID().replaceAll("-", "").slice(0, 16)}`,
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes,
      status: "created",
    };
  }

  async refund() {
    return { id: `mock_refund_${crypto.randomUUID().slice(0, 8)}`, status: "processed" };
  }
}

class RazorpayPayments {
  constructor() {
    this.name = "razorpay";
    this.publicKey = config.razorpay.keyId;
    this.instance = null;
  }

  async sdk() {
    if (!this.instance) {
      const { default: Razorpay } = await import("razorpay");
      this.instance = new Razorpay({
        key_id: config.razorpay.keyId,
        key_secret: config.razorpay.keySecret,
      });
    }
    return this.instance;
  }

  async createOrder({ amountPaise, receipt, notes }) {
    const instance = await this.sdk();
    const order = await instance.orders.create({
      amount: amountPaise,
      currency: config.razorpay.currency,
      receipt,
      notes,
    });
    return { id: order.id, amount: order.amount, currency: order.currency, receipt, notes, status: order.status };
  }

  verifyCheckout({ razorpay_order_id, razorpay_payment_id, razorpay_signature }) {
    const expected = crypto
      .createHmac("sha256", config.razorpay.keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");
    const a = Buffer.from(expected);
    const b = Buffer.from(String(razorpay_signature || ""));
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  verifyWebhook({ rawBody, signature }) {
    const expected = crypto
      .createHmac("sha256", config.razorpay.webhookSecret)
      .update(rawBody)
      .digest("hex");
    const a = Buffer.from(expected);
    const b = Buffer.from(String(signature || ""));
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  async refund(paymentId, amountPaise) {
    const instance = await this.sdk();
    return instance.payments.refund(paymentId, { amount: amountPaise });
  }
}

export function paymentsProvider() {
  return config.paymentsProvider === "razorpay" ? new RazorpayPayments() : new MockPayments();
}

export function isMockPayments() {
  return config.paymentsProvider === "mock";
}
