import { createNotifier } from "@subscript/shared/backend/notify";
import { sendEmail } from "./email.js";

const notifier = createNotifier({ sendEmail });

export const notifyUser = notifier.notifyUser;
export { unreadCount } from "@subscript/shared/backend/notify";
