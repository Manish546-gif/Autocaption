import mongoose from "mongoose";
import { GIFT_STATUS } from "../constants.js";
import { baseSchemaOptions, idField, registration } from "./helpers.js";

const { Schema } = mongoose;

const giftSchema = new Schema(
  {
    _id: idField,
    codeHash: { type: String, required: true, unique: true },
    codeLast4: { type: String, required: true, maxlength: 8 },
    senderUserId: { type: String, default: null, index: true },
    workspaceId: { type: String, default: null, index: true },
    recipientEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
    recipientName: { type: String, default: "", maxlength: 80 },
    recipientUserId: { type: String, default: null, index: true },
    minutes: { type: Number, required: true, min: 1 },
    message: { type: String, default: "", maxlength: 280 },
    status: { type: String, enum: Object.values(GIFT_STATUS), default: GIFT_STATUS.SENT, index: true },
    expiresAt: { type: Date, required: true, index: true },
    redeemedBy: { type: String, default: null },
    redeemedAt: { type: Date, default: null },
    orderId: { type: String, default: null, index: true },
    adminGift: { type: Boolean, default: false },
    reason: { type: String, default: null, maxlength: 500 },
    createdBy: { type: String, default: null },
  },
  baseSchemaOptions
);
giftSchema.index({ recipientEmail: 1, status: 1, createdAt: -1 });

const couponSchema = new Schema(
  {
    _id: idField,
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    type: { type: String, enum: ["percentage", "fixed"], required: true },
    value: { type: Number, required: true, min: 1 },
    maxDiscountPaise: { type: Number, default: null },
    minOrderPaise: { type: Number, default: 0 },
    startsAt: { type: Date, default: null },
    expiresAt: { type: Date, default: null, index: true },
    maxRedemptions: { type: Number, default: 1000 },
    perUserLimit: { type: Number, default: 1 },
    usedCount: { type: Number, default: 0 },
    active: { type: Boolean, default: true, index: true },
    description: { type: String, default: "", maxlength: 160 },
    createdBy: { type: String, default: null },
  },
  baseSchemaOptions
);

const couponUseSchema = new Schema(
  {
    _id: idField,
    couponId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    count: { type: Number, default: 1 },
  },
  baseSchemaOptions
);
couponUseSchema.index({ couponId: 1, userId: 1 }, { unique: true });

const redemptionSchema = new Schema(
  {
    _id: idField,
    couponId: { type: String, required: true, index: true },
    userId: { type: String, required: true, index: true },
    orderId: { type: String, required: true, unique: true },
    discountPaise: { type: Number, required: true },
    status: { type: String, enum: ["reserved", "consumed", "released"], default: "reserved" },
  },
  baseSchemaOptions
);

const referralSchema = new Schema(
  {
    _id: idField,
    referrerUserId: { type: String, required: true, index: true },
    referredUserId: { type: String, required: true, unique: true },
    code: { type: String, required: true, uppercase: true },
    status: { type: String, enum: ["pending", "qualified", "rewarded", "rejected"], default: "pending", index: true },
    qualifyingOrderId: { type: String, default: null },
    rewardSecondsReferrer: { type: Number, default: 0 },
    rewardSecondsReferred: { type: Number, default: 0 },
    rewardedAt: { type: Date, default: null },
    rewardedBy: { type: String, default: null },
    rewardReason: { type: String, default: "" },
    rejectedAt: { type: Date, default: null },
  },
  baseSchemaOptions
);

export const Gift = registration("Gift", giftSchema, "gifts");
export const Coupon = registration("Coupon", couponSchema, "coupons");
export const CouponUse = registration("CouponUse", couponUseSchema, "coupon_uses");
export const Redemption = registration("Redemption", redemptionSchema, "redemptions");
export const Referral = registration("Referral", referralSchema, "referrals");
