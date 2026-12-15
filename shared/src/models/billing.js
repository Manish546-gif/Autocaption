import mongoose from "mongoose";
import { ORDER_STATUS, TOKEN_KINDS } from "../constants.js";
import { appendOnly, baseSchemaOptions, idField, registration } from "./helpers.js";

const { Schema } = mongoose;

const packSchema = new Schema(
  {
    _id: idField,
    minutes: { type: Number, required: true, min: 1 },
    pricePaise: { type: Number, required: true, min: 0 },
    badge: { type: String, default: "", maxlength: 40 },
    description: { type: String, default: "", maxlength: 160 },
    kind: { type: String, enum: ["tokens", "gift"], default: "tokens", index: true },
    active: { type: Boolean, default: true, index: true },
    sort: { type: Number, default: 0 },
    updatedBy: { type: String, default: null },
  },
  baseSchemaOptions
);
packSchema.index({ active: 1, kind: 1, sort: 1 });

const orderSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    packId: { type: String, required: true },
    kind: { type: String, enum: ["tokens", "gift"], default: "tokens" },
    minutes: { type: Number, required: true },
    amountPaise: { type: Number, required: true },
    discountPaise: { type: Number, default: 0 },
    totalPaise: { type: Number, required: true },
    couponId: { type: String, default: null },
    status: { type: String, enum: Object.values(ORDER_STATUS), default: ORDER_STATUS.CREATED, index: true },
    provider: { type: String, default: "mock" },
    providerOrderId: { type: String, default: null, unique: true, sparse: true },
    providerPaymentId: { type: String, default: null },
    invoiceNumber: { type: String, default: null, unique: true, sparse: true },
    invoiceKey: { type: String, default: null },
    giftId: { type: String, default: null },
    paidAt: { type: Date, default: null },
    refundedAt: { type: Date, default: null },
    refundReason: { type: String, default: null, maxlength: 500 },
    refundedBy: { type: String, default: null },
    failureReason: { type: String, default: null },
    metadata: { type: Schema.Types.Mixed, default: {} },
  },
  baseSchemaOptions
);
orderSchema.index({ workspaceId: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });

const paymentEventSchema = new Schema(
  {
    _id: idField,
    provider: { type: String, default: "mock" },
    providerEventId: { type: String, required: true, unique: true },
    type: { type: String, required: true },
    orderId: { type: String, default: null, index: true },
    payloadHash: { type: String, required: true },
    processedAt: { type: Date, default: Date.now },
    result: { type: String, default: "processed" },
  },
  { versionKey: false, minimize: false, timestamps: { createdAt: true, updatedAt: false } }
);

const ledgerSchema = new Schema(
  {
    _id: idField,
    workspaceId: { type: String, required: true, index: true },
    deltaSeconds: { type: Number, required: true },
    kind: { type: String, enum: Object.values(TOKEN_KINDS), required: true, index: true },
    reason: { type: String, default: "", maxlength: 500 },
    jobId: { type: String, default: null, index: true },
    orderId: { type: String, default: null, index: true },
    giftId: { type: String, default: null, index: true },
    referralId: { type: String, default: null, index: true },
    adminId: { type: String, default: null },
    idempotencyKey: { type: String, required: true, unique: true },
    metadata: { type: Schema.Types.Mixed, default: {} },
    createdAt: { type: Date, default: Date.now },
  },
  { versionKey: false, minimize: false, timestamps: { createdAt: false, updatedAt: false } }
);
ledgerSchema.index({ workspaceId: 1, createdAt: -1 });
appendOnly(ledgerSchema, "token_ledger");

const reservationSchema = new Schema(
  {
    _id: idField,
    jobId: { type: String, required: true, unique: true },
    workspaceId: { type: String, required: true, index: true },
    seconds: { type: Number, required: true, min: 1 },
    status: { type: String, enum: ["reserved", "charged", "released"], default: "reserved", index: true },
    reserveEntryId: { type: String, default: null },
    chargeEntryId: { type: String, default: null },
    releaseEntryId: { type: String, default: null },
    releasedReason: { type: String, default: null },
    expiresAt: { type: Date, default: null },
  },
  baseSchemaOptions
);

export const Pack = registration("Pack", packSchema, "packs");
export const Order = registration("Order", orderSchema, "orders");
export const PaymentEvent = registration("PaymentEvent", paymentEventSchema, "payment_events");
export const TokenLedger = registration("TokenLedger", ledgerSchema, "token_ledger");
export const TokenReservation = registration("TokenReservation", reservationSchema, "token_reservations");
