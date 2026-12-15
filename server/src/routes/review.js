import { Router } from "express";
import { reviewCommentSchema, reviewDecisionSchema } from "@subscript/shared";
import { validate, body } from "../middleware/validate.js";
import { reviewLimiter } from "../security.js";
import { getPublicReview, addPublicComment, decidePublicReview } from "../services/reviews.js";

const router = Router();

router.get("/review/:token", reviewLimiter, async (req, res) => {
  res.json(await getPublicReview(req.params.token));
});

router.post("/review/:token/comments", reviewLimiter, validate(reviewCommentSchema), async (req, res) => {
  res.status(201).json({ comment: await addPublicComment(req.params.token, body(req)) });
});

router.post("/review/:token/decision", reviewLimiter, validate(reviewDecisionSchema), async (req, res) => {
  res.json(await decidePublicReview(req.params.token, body(req)));
});

export default router;
