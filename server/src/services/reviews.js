import crypto from "node:crypto";
import {
  ReviewLink,
  Comment,
  Project,
  Video,
  Transcript,
  Client,
  Workspace,
  User,
} from "@subscript/shared/models";
import { REVIEW_STATUS, LIMITS } from "@subscript/shared/constants";
import { normalizeCaptions } from "@subscript/shared";
import { assertProject } from "./access.js";
import { badRequest, notFound } from "../errors.js";
import { storage } from "./storage.js";
import { notifyUser } from "./notify.js";
import { emailTemplates, sendEmail } from "./email.js";
import { config } from "../config.js";
import { logActivity } from "./audit.js";

const hashToken = (token) => crypto.createHash("sha256").update(token).digest("hex");

export function reviewUrl(token) {
  return `${config.publicSiteUrl}/review/${token}`;
}

export async function createReviewLink(user, workspace, projectId, input) {
  const { project } = await assertProject(user, projectId);
  const token = crypto.randomBytes(32).toString("base64url");
  const days = Math.min(30, Math.max(1, input.expiresInDays || LIMITS.REVIEW_LINK_DAYS));
  const link = await ReviewLink.create({
    workspaceId: workspace._id,
    projectId: project._id,
    tokenHash: hashToken(token),
    expiresAt: new Date(Date.now() + days * 24 * 3600 * 1000),
    allowDownload: Boolean(input.allowDownload),
    createdBy: user._id,
  });
  let emailStatus = "not_sent";
  let client = null;
  if (project.clientId) {
    client = await Client.findOne({ _id: project.clientId, workspaceId: workspace._id }).lean();
    if (client?.email) {
      const result = await sendEmail({
        to: client.email,
        ...emailTemplates.review({
          recipientName: client.name,
          projectTitle: project.title,
          workspaceName: workspace.name,
          link: reviewUrl(token),
        }),
      });
      emailStatus = result.status;
    }
  }
  await logActivity({
    workspaceId: workspace._id,
    userId: user._id,
    type: "review.created",
    message: `Shared “${project.title}” for review`,
    entityType: "project",
    entityId: project._id,
  });
  return {
    id: link._id,
    url: reviewUrl(token),
    expiresAt: link.expiresAt,
    approvalStatus: link.approvalStatus,
    clientName: client?.name || null,
    clientEmail: client?.email || null,
    emailStatus,
  };
}

export async function listReviewLinks(user, workspace, projectId) {
  await assertProject(user, projectId);
  const links = await ReviewLink.find({ projectId, workspaceId: workspace._id, revokedAt: null })
    .sort({ createdAt: -1 })
    .lean();
  return links.map((link) => ({
    id: link._id,
    approvalStatus: link.approvalStatus,
    expiresAt: link.expiresAt,
    viewCount: link.viewCount,
    lastViewedAt: link.lastViewedAt,
    allowDownload: link.allowDownload,
    createdAt: link.createdAt,
    url: null,
  }));
}

export async function revokeReviewLink(user, workspace, linkId) {
  const link = await ReviewLink.findOne({ _id: linkId, workspaceId: workspace._id });
  if (!link) throw notFound("Review link not found", "REVIEW_LINK_NOT_FOUND");
  if (link.revokedAt) return { ok: true };
  link.revokedAt = new Date();
  await link.save();
  return { ok: true };
}

async function resolveReviewToken(token) {
  if (!token || token.length < 20) throw notFound("Review link is invalid", "REVIEW_NOT_FOUND");
  const link = await ReviewLink.findOne({ tokenHash: hashToken(token) });
  if (!link) throw notFound("Review link is invalid", "REVIEW_NOT_FOUND");
  if (link.revokedAt) throw badRequest("This review link was revoked", undefined, "REVIEW_REVOKED");
  if (link.expiresAt.getTime() < Date.now()) {
    throw badRequest("This review link has expired", undefined, "REVIEW_EXPIRED");
  }
  return link;
}

export async function getPublicReview(token) {
  const link = await resolveReviewToken(token);
  const [project, video, transcript, workspace, comments] = await Promise.all([
    Project.findOne({ _id: link.projectId, deletedAt: null }).lean(),
    Video.findOne({ projectId: link.projectId, deletedAt: null }).sort({ createdAt: -1 }).lean(),
    Transcript.findOne({ projectId: link.projectId }).lean(),
    Workspace.findById(link.workspaceId).lean(),
    Comment.find({ reviewLinkId: link._id }).sort({ timestampMs: 1, createdAt: 1 }).lean(),
  ]);
  if (!project) throw notFound("This review is no longer available", "REVIEW_NOT_FOUND");
  const client = project.clientId ? await Client.findOne({ _id: project.clientId }).lean() : null;
  const videoUrl = video ? await storage.signedUrl(video.storageKey, 4 * 3600) : null;
  link.viewCount += 1;
  link.lastViewedAt = new Date();
  await link.save();
  return {
    project: {
      id: project._id,
      title: project.title,
      language: project.language,
      durationMs: project.durationMs,
      style: project.style,
      templateId: project.templateId,
    },
    workspaceName: workspace?.name || "Your editor",
    clientName: client?.name || null,
    videoUrl,
    captions: normalizeCaptions(transcript?.captions || []),
    approvalStatus: link.approvalStatus,
    allowDownload: link.allowDownload,
    expiresAt: link.expiresAt,
    decisionNote: link.decisionNote,
    comments: comments.map(publicComment),
  };
}

function publicComment(comment) {
  return {
    id: comment._id,
    timestampMs: comment.timestampMs,
    authorName: comment.authorName,
    body: comment.body,
    resolved: comment.resolved,
    createdAt: comment.createdAt,
  };
}

async function ownerAndProject(link) {
  const project = await Project.findById(link.projectId).lean();
  const workspace = await Workspace.findById(link.workspaceId).lean();
  const owner = workspace ? await User.findById(workspace.ownerId).lean() : null;
  return { project, workspace, owner };
}

export async function addPublicComment(token, input) {
  const link = await resolveReviewToken(token);
  const comment = await Comment.create({
    workspaceId: link.workspaceId,
    projectId: link.projectId,
    reviewLinkId: link._id,
    timestampMs: Math.round(input.timestampMs),
    authorName: input.authorName,
    authorEmail: input.authorEmail || "",
    body: input.body,
  });
  const { project, workspace, owner } = await ownerAndProject(link);
  if (owner && project) {
    await notifyUser({
      userId: owner._id,
      workspaceId: workspace?._id,
      type: "review.comment",
      title: `New comment on “${project.title}”`,
      body: `${input.authorName}: ${input.body.slice(0, 140)}`,
      link: `/app/projects/${project._id}/edit`,
      email: emailTemplates.review({
        recipientName: owner.name,
        projectTitle: project.title,
        workspaceName: "SUBSCRIPT",
        link: `${config.publicSiteUrl}/app/projects/${project._id}/edit`,
      }),
      emailPreference: "emailReview",
    });
  }
  return publicComment(comment);
}

export async function decidePublicReview(token, input) {
  const link = await resolveReviewToken(token);
  if (link.approvalStatus === input.decision) {
    return { approvalStatus: link.approvalStatus, duplicate: true };
  }
  link.approvalStatus =
    input.decision === "approved" ? REVIEW_STATUS.APPROVED : REVIEW_STATUS.CHANGES_REQUESTED;
  link.decisionNote = input.note || null;
  link.decidedBy = input.authorName || null;
  link.decidedAt = new Date();
  await link.save();
  const { project, workspace, owner } = await ownerAndProject(link);
  if (owner && project) {
    const approved = link.approvalStatus === REVIEW_STATUS.APPROVED;
    await notifyUser({
      userId: owner._id,
      workspaceId: workspace?._id,
      type: approved ? "review.approved" : "review.changes",
      title: approved ? `“${project.title}” was approved` : `Changes requested on “${project.title}”`,
      body: input.note ? String(input.note).slice(0, 200) : "",
      link: `/app/projects/${project._id}/edit`,
      email: emailTemplates.review({
        recipientName: owner.name,
        projectTitle: approved ? `${project.title} — approved` : `${project.title} — changes requested`,
        workspaceName: "SUBSCRIPT",
        link: `${config.publicSiteUrl}/app/projects/${project._id}/edit`,
      }),
      emailPreference: "emailReview",
    });
  }
  return { approvalStatus: link.approvalStatus, decidedAt: link.decidedAt };
}

export async function ownerReviewLink(user, workspace, linkId) {
  const link = await ReviewLink.findOne({ _id: linkId, workspaceId: workspace._id });
  if (!link) throw notFound("Review link not found", "REVIEW_LINK_NOT_FOUND");
  return { id: link._id, approvalStatus: link.approvalStatus };
}

export async function resolveComment(user, workspace, commentId) {
  const comment = await Comment.findOne({ _id: commentId, workspaceId: workspace._id });
  if (!comment) throw notFound("Comment not found", "COMMENT_NOT_FOUND");
  comment.resolved = !comment.resolved;
  await comment.save();
  return publicComment(comment);
}

export async function projectComments(user, workspace, projectId) {
  await assertProject(user, projectId);
  const comments = await Comment.find({ projectId, workspaceId: workspace._id }).sort({ timestampMs: 1 }).lean();
  return comments.map(publicComment);
}
