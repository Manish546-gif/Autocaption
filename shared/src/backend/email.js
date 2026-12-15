import fs from "node:fs";
import fsp from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { EmailLog } from "../models/index.js";

const LAYOUT = (body) => `<!doctype html>
<html><body style="margin:0;padding:32px;background:#f8f8f8;font-family:'Inter Tight',system-ui,sans-serif;color:#222">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #dedede;border-radius:8px">
    <tr><td style="padding:28px 28px 8px">
      <div style="font-size:12px;letter-spacing:0.18em;text-transform:uppercase;color:#6b6b6b">SUBSCRIPT</div>
    </td></tr>
    <tr><td style="padding:8px 28px 28px;font-size:15px;line-height:1.6">${body}</td></tr>
    <tr><td style="padding:16px 28px 28px;border-top:1px solid #dedede;font-size:12px;color:#6b6b6b">
      Sent by SUBSCRIPT. Replies are read by a human.
    </td></tr>
  </table>
</body></html>`;

const esc = (value) =>
  String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);

export const emailTemplates = {
  welcome: ({ name, siteUrl }) => ({
    subject: "Your 20 free caption minutes are ready",
    template: "welcome",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>Your SUBSCRIPT workspace is ready with <strong>20 free minutes</strong>. Upload a reel, get word-timed captions, style them and export.</p><p><a href="${esc(siteUrl)}/app" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Open dashboard</a></p><p style="color:#6b6b6b">Minutes are charged per started minute of transcription. Exports are free.</p>`
    ),
    text: `Hi ${name}, your SUBSCRIPT workspace is ready with 20 free minutes. Open ${siteUrl}/app`,
  }),
  reset: ({ name, link }) => ({
    subject: "Reset your SUBSCRIPT password",
    template: "password_reset",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>Use the button below to choose a new password. The link expires in 60 minutes and works once.</p><p><a href="${esc(link)}" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Reset password</a></p><p style="color:#6b6b6b">If you did not request this, you can ignore the email. Your password stays unchanged.</p>`
    ),
    text: `Reset your SUBSCRIPT password: ${link} (expires in 60 minutes)`,
  }),
  jobReady: ({ name, projectTitle, link, minutes }) => ({
    subject: `Captions ready — ${projectTitle}`,
    template: "job_ready",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>Your captions for <strong>${esc(projectTitle)}</strong> are ready to edit and export.</p><p style="color:#6b6b6b">${esc(minutes)} transcription minutes were used.</p><p><a href="${esc(link)}" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Open editor</a></p>`
    ),
    text: `Captions ready for ${projectTitle}: ${link}`,
  }),
  jobFailed: ({ name, projectTitle, link, reason }) => ({
    subject: `Captioning could not finish — ${projectTitle}`,
    template: "job_failed",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>We could not finish captions for <strong>${esc(projectTitle)}</strong>. Reserved minutes were released back to your balance.</p><p style="color:#6b6b6b">${esc(reason)}</p><p><a href="${esc(link)}" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Retry</a></p>`
    ),
    text: `Captioning failed for ${projectTitle}. Minutes released. Retry: ${link}`,
  }),
  gift: ({ recipientName, senderName, minutes, message, code, link }) => ({
    subject: `${senderName || "A friend"} sent you ${minutes} caption minutes`,
    template: "gift_sent",
    html: LAYOUT(
      `<p>Hi ${esc(recipientName)},</p><p><strong>${esc(senderName || "Someone")}</strong> sent you <strong>${esc(minutes)} minutes</strong> of SUBSCRIPT captions.</p>${message ? `<p style="border-left:2px solid #dedede;padding-left:12px;color:#6b6b6b">${esc(message)}</p>` : ""}<p>Your code: <code style="background:#ededed;padding:4px 8px;border-radius:6px">${esc(code)}</code></p><p><a href="${esc(link)}" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Redeem gift</a></p><p style="color:#6b6b6b">Works once. Expires in 30 days.</p>`
    ),
    text: `${senderName || "Someone"} sent you ${minutes} SUBSCRIPT minutes. Code: ${code}. Redeem: ${link}`,
  }),
  receipt: ({ name, orderNumber, packMinutes, totalPaise, link }) => ({
    subject: `Receipt ${orderNumber}`,
    template: "receipt",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>Payment received for <strong>${esc(packMinutes)} caption minutes</strong>.</p><p>Total: <strong>${formatInr(totalPaise)}</strong><br/>Invoice: ${esc(orderNumber)}</p><p><a href="${esc(link)}" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">View invoice</a></p>`
    ),
    text: `Receipt ${orderNumber}: ${packMinutes} minutes, ${formatInr(totalPaise)}. ${link}`,
  }),
  review: ({ recipientName, projectTitle, link, workspaceName }) => ({
    subject: `${workspaceName || "Your editor"} shared a cut for review`,
    template: "review_link",
    html: LAYOUT(
      `<p>Hi ${esc(recipientName || "there")},</p><p><strong>${esc(workspaceName || "Your editor")}</strong> shared <strong>${esc(projectTitle)}</strong> for review.</p><p>Watch the cut, leave timestamped comments and approve when it is ready.</p><p><a href="${esc(link)}" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Open review</a></p><p style="color:#6b6b6b">This private link expires automatically. Do not forward it.</p>`
    ),
    text: `${workspaceName || "Your editor"} shared ${projectTitle} for review: ${link}`,
  }),
  retention: ({ name, projectTitle, days, link }) => ({
    subject: `Video cleanup scheduled — ${projectTitle}`,
    template: "retention",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>The source video for <strong>${esc(projectTitle)}</strong> will be deleted in ${esc(days)} days under our retention policy. Your captions, edits and exports stay available.</p><p><a href="${esc(link)}" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Open project</a></p>`
    ),
    text: `Source video for ${projectTitle} will be deleted in ${days} days.`,
  }),
  ticketReply: ({ name, subject, body, siteUrl }) => ({
    subject: `Re: ${subject}`,
    template: "ticket_reply",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>Thanks for writing in. Here is an update on <strong>${esc(subject)}</strong>:</p><p style="border-left:2px solid #dedede;padding-left:12px">${esc(body)}</p><p><a href="${esc(siteUrl)}/app/support" style="display:inline-block;background:#222;color:#fff;text-decoration:none;padding:10px 16px;border-radius:8px">Open ticket</a></p>`
    ),
    text: `Re: ${subject}\n\n${body}\n\n${siteUrl}/app/support`,
  }),
  contact: ({ name, siteUrl }) => ({
    subject: "We received your message",
    template: "contact_received",
    html: LAYOUT(
      `<p>Hi ${esc(name)},</p><p>Thanks for reaching out. A human reads every message and replies within one business day.</p><p>Meanwhile you can open the dashboard at <a href="${esc(siteUrl)}">${esc(siteUrl)}</a>.</p>`
    ),
    text: `Thanks for reaching out. We reply within one business day. ${siteUrl}`,
  }),
};

export function formatInr(paise) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(
    (Number(paise) || 0) / 100
  );
}

class MockEmailProvider {
  constructor(config) {
    this.name = "mock";
    this.directory = path.join(config.dataDir, ".mail");
    fs.mkdirSync(this.directory, { recursive: true });
  }

  async send({ to, subject, html, text, template }) {
    const id = `mock_${crypto.randomUUID()}`;
    const file = path.join(this.directory, `${Date.now()}_${template || "email"}_${id.slice(5, 13)}.json`);
    await fsp.writeFile(file, JSON.stringify({ to, subject, html, text, template, id, at: new Date().toISOString() }, null, 2));
    return { id, provider: this.name, file };
  }
}

class ResendEmailProvider {
  constructor(config) {
    this.name = "resend";
    this.apiKey = config.resendApiKey;
    this.from = config.emailFrom;
  }

  async send({ to, subject, html, text }) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        authorization: `Bearer ${this.apiKey}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({ from: this.from, to, subject, html, text }),
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) {
      throw new Error(`Resend error ${response.status}: ${body.message || "unknown"}`);
    }
    return { id: body.id, provider: this.name };
  }
}

export function createEmailService(config) {
  let provider = null;

  const emailProvider = () => {
    if (provider) return provider;
    if (config.emailProvider === "resend") provider = new ResendEmailProvider(config);
    else if (config.emailProvider === "mock") provider = new MockEmailProvider(config);
    else throw new Error(`Unsupported EMAIL_PROVIDER: ${config.emailProvider}`);
    return provider;
  };

  async function sendEmail({ to, subject, html, text, template }) {
    const log = await EmailLog.create({
      to,
      subject,
      template: template || "generic",
      provider: config.emailProvider,
      status: "queued",
    });
    try {
      const result = await emailProvider().send({ to, subject, html, text, template });
      log.status = "sent";
      log.messageId = result.id;
      await log.save();
      return { status: "sent", id: result.id, provider: result.provider };
    } catch (error) {
      log.status = "failed";
      log.error = String(error.message || error).slice(0, 500);
      await log.save();
      return { status: "failed", error: log.error, provider: config.emailProvider };
    }
  }

  async function sendTemplate(templateName, data) {
    const template = emailTemplates[templateName](data);
    return sendEmail({ to: data.to, ...template });
  }

  return { sendEmail, sendTemplate };
}
