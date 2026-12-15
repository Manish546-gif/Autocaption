import { describe, expect, it } from "vitest";
import {
  adminGiftSchema,
  adminTokenAdjustSchema,
  captionsSchema,
  editorUpdateSchema,
  overlaySchema,
  clientCreateSchema,
  couponSchema,
  exportCreateSchema,
  formatZodError,
  giftCreateSchema,
  giftRedeemSchema,
  loginSchema,
  orderCreateSchema,
  parseOrThrow,
  projectCreateSchema,
  registerSchema,
  resetPasswordSchema,
  reviewCommentSchema,
  styleSchema,
} from "../src/schemas.js";
import { LIMITS } from "../src/constants.js";
import { CAPTION_TEMPLATES, defaultStyleFor } from "../src/templates.js";

describe("auth schemas", () => {
  it("accepts a valid registration and lowercases the email", () => {
    const parsed = registerSchema.parse({
      name: "Aarav",
      email: "AARAV@Example.COM ",
      password: "correct horse battery",
      acceptedTerms: true,
    });
    expect(parsed.email).toBe("aarav@example.com");
  });

  it("rejects short passwords and missing terms", () => {
    expect(registerSchema.safeParse({ name: "A", email: "a@b.co", password: "short", acceptedTerms: true }).success).toBe(false);
    expect(registerSchema.safeParse({ name: "A", email: "a@b.co", password: "longenough", acceptedTerms: false }).success).toBe(false);
    expect(LIMITS.MIN_PASSWORD_LENGTH).toBe(8);
  });

  it("rejects invalid login emails", () => {
    expect(loginSchema.safeParse({ email: "not-an-email", password: "x" }).success).toBe(false);
  });

  it("requires a real reset token", () => {
    expect(resetPasswordSchema.safeParse({ token: "short", password: "longenough" }).success).toBe(false);
    expect(resetPasswordSchema.safeParse({ token: "a".repeat(32), password: "longenough" }).success).toBe(true);
  });

  it("returns readable validation details", () => {
    const result = registerSchema.safeParse({});
    expect(result.success).toBe(false);
    const formatted = formatZodError(result.error);
    expect(formatted.code).toBe("VALIDATION_ERROR");
    expect(formatted.details.length).toBeGreaterThan(0);
    expect(formatted.details[0].path).toBeTruthy();
  });

  it("throws an AppError-shaped error from parseOrThrow", () => {
    try {
      parseOrThrow(loginSchema, { email: "bad", password: "" });
      throw new Error("should have thrown");
    } catch (error) {
      expect(error.status).toBe(400);
      expect(error.code).toBe("VALIDATION_ERROR");
    }
  });
});

describe("editor schemas", () => {
  it("applies safe project defaults", () => {
    const parsed = projectCreateSchema.parse({ title: "Mumbai nights" });
    expect(parsed.language).toBe("hinglish");
    expect(parsed.script).toBe("roman");
    expect(parsed.templateId).toBe("editorial");
  });

  it("rejects a project without a title", () => {
    expect(projectCreateSchema.safeParse({ title: "  " }).success).toBe(false);
  });

  it("rejects a client without a name", () => {
    expect(clientCreateSchema.safeParse({ name: "" }).success).toBe(false);
    expect(clientCreateSchema.safeParse({ name: "Nike India" }).success).toBe(true);
  });

  it("accepts the default caption style and rejects bad colours", () => {
    const style = defaultStyleFor("editorial");
    expect(styleSchema.safeParse(style).success).toBe(true);
    expect(styleSchema.safeParse({ ...style, textColor: "red" }).success).toBe(false);
    expect(styleSchema.safeParse({ ...style, fontSize: 400 }).success).toBe(false);
  });

  it("includes validated defaults for both imported caption libraries", () => {
    const imported = CAPTION_TEMPLATES.filter((template) => template.renderer !== "native");
    expect(imported).toHaveLength(22);
    expect(new Set(imported.map((template) => template.id)).size).toBe(22);
    for (const template of imported) {
      expect(styleSchema.safeParse(template.defaults).success, template.id).toBe(true);
    }
  });

  it("validates captions and word order", () => {
    const caption = {
      id: "cap_1",
      startMs: 0,
      endMs: 1200,
      words: [{ id: "w1", text: "hi", startMs: 0, endMs: 400 }],
    };
    expect(captionsSchema.safeParse([caption]).success).toBe(true);
    expect(
      captionsSchema.safeParse([
        { ...caption, words: [{ id: "w1", text: "hi", startMs: 500, endMs: 100 }] },
      ]).success
    ).toBe(false);
    expect(captionsSchema.safeParse([{
      ...caption,
      words: [{ ...caption.words[0], templateId: "solo" }],
    }]).success).toBe(true);
    expect(captionsSchema.safeParse([{
      ...caption,
      lineOverrides: { "0": { fontSize: 64, uppercase: true } },
      words: [{
        ...caption.words[0],
        chunkWordsPerLine: 3,
        chunkStyleOverride: { textColor: "#00FF00" },
      }],
    }]).success).toBe(true);
  });

  it("validates overlay times and atomic editor payloads", () => {
    const overlay = overlaySchema.parse({
      id: "text-1",
      type: "text",
      startMs: 100,
      endMs: 800,
      text: "Title",
    });
    expect(overlay.x).toBe(50);
    expect(overlaySchema.safeParse({ ...overlay, endMs: 100 }).success).toBe(false);
    const style = defaultStyleFor("editorial");
    const editor = editorUpdateSchema.safeParse({
      captions: [{ id: "cap-1", startMs: 0, endMs: 400, words: [{ id: "w1", text: "Hi", startMs: 0, endMs: 400 }] }],
      style,
      overlays: [overlay],
      layoutRanges: [],
      version: 0,
    });
    expect(editor.success).toBe(true);
  });

  it("accepts timelines beyond the old five minute cap", () => {
    // Video duration is not capped, so captions may live well past 5:00.
    const longCaption = {
      id: "cap-long",
      startMs: 1_190_000,
      endMs: 1_193_090,
      words: [{ id: "w-long", text: "tail", startMs: 1_190_000, endMs: 1_193_090 }],
    };
    const editor = editorUpdateSchema.safeParse({
      captions: [longCaption],
      style: defaultStyleFor("editorial"),
      overlays: [{ id: "o1", type: "text", startMs: 1_191_000, endMs: 1_192_000, text: "End" }],
      layoutRanges: [{ id: "lr1", startMs: 1_190_000, endMs: 1_193_090, layoutId: "editorial" }],
      version: 3,
    });
    expect(editor.success).toBe(true);
    expect(captionsSchema.safeParse([longCaption]).success).toBe(true);
    // The sanity ceiling still rejects impossible values.
    expect(
      captionsSchema.safeParse([
        { ...longCaption, endMs: LIMITS.MAX_TIMELINE_MS + 1 },
      ]).success
    ).toBe(false);
  });
});

describe("billing schemas", () => {
  it("only allows known export formats", () => {
    expect(exportCreateSchema.parse({ format: "mp4" }).fps).toBe(30);
    expect(exportCreateSchema.safeParse({ format: "mp4", fps: 60 }).success).toBe(true);
    expect(exportCreateSchema.safeParse({ format: "mp4", fps: 25 }).success).toBe(false);
    expect(exportCreateSchema.safeParse({ format: "avi" }).success).toBe(false);
  });

  it("defaults order kind to tokens", () => {
    expect(orderCreateSchema.parse({ packId: "pack_1" }).kind).toBe("tokens");
  });

  it("accepts percentage and fixed coupons but normalises the code", () => {
    const parsed = couponSchema.parse({ code: " launch20 ", type: "percentage", value: 20 });
    expect(parsed.code).toBe("LAUNCH20");
    expect(couponSchema.safeParse({ code: "x", type: "fixed", value: 100 }).success).toBe(false);
  });

  it("limits coupon value to integers", () => {
    expect(couponSchema.safeParse({ code: "SAVE10", type: "percentage", value: 10.5 }).success).toBe(false);
  });
});

describe("gifts and admin", () => {
  it("requires a valid recipient email", () => {
    const packId = "pack_123";
    expect(giftCreateSchema.safeParse({ packId, recipientEmail: "friend@example.com" }).success).toBe(true);
    expect(giftCreateSchema.safeParse({ packId, recipientEmail: "friend" }).success).toBe(false);
  });

  it("rejects empty gift codes", () => {
    expect(giftRedeemSchema.safeParse({ code: "   " }).success).toBe(false);
  });

  it("requires a reason for admin gifts", () => {
    expect(adminGiftSchema.safeParse({ minutes: 20, reason: "x" }).success).toBe(false);
    expect(adminGiftSchema.safeParse({ minutes: 20, reason: "Support recovery" }).success).toBe(true);
  });

  it("requires a non-zero admin adjustment with a reason", () => {
    expect(adminTokenAdjustSchema.safeParse({ deltaSeconds: 0, reason: "test" }).success).toBe(false);
    expect(adminTokenAdjustSchema.safeParse({ deltaSeconds: 60, reason: "test" }).success).toBe(true);
  });
});

describe("review schemas", () => {
  it("caps comment length", () => {
    const base = { authorName: "Client", timestampMs: 1000, body: "Fix this" };
    expect(reviewCommentSchema.safeParse(base).success).toBe(true);
    expect(reviewCommentSchema.safeParse({ ...base, body: "x".repeat(5000) }).success).toBe(false);
  });

  it("rejects negative timestamps", () => {
    expect(
      reviewCommentSchema.safeParse({ authorName: "Client", timestampMs: -5, body: "Fix" }).success
    ).toBe(false);
  });
});
