import { Notification, Profile, User } from "../models/index.js";

/**
 * In-app notification with an optional transactional email. Shared by the API
 * and the worker so job-ready / failure notices behave the same everywhere.
 */
export function createNotifier({ sendEmail }) {
  async function notifyUser({
    userId,
    workspaceId = null,
    type,
    title,
    body = "",
    link = null,
    email = null,
    emailPreference = "emailJobReady",
  }) {
    const notification = await Notification.create({
      userId,
      workspaceId,
      type,
      title,
      body,
      link,
    });

    if (!email) return notification;

    try {
      const user = await User.findById(userId).lean();
      if (!user || user.status !== "active") return notification;
      const profile = await Profile.findOne({ userId }).lean();
      const prefs = profile?.notificationPrefs || {};
      if (prefs[emailPreference] === false) return notification;
      const result = await sendEmail({ to: user.email, ...email });
      if (result.status === "sent") {
        notification.emailSentAt = new Date();
        await notification.save();
      }
    } catch (error) {
      console.error("[notify] email failed", error.message);
    }
    return notification;
  }

  async function unreadCount(userId) {
    return Notification.countDocuments({ userId, readAt: null });
  }

  return { notifyUser, unreadCount };
}

export async function unreadCount(userId) {
  return Notification.countDocuments({ userId, readAt: null });
}
