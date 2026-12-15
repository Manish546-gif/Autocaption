import { createNotifier } from "@subscript/shared/backend/notify";
import { createEmailService } from "@subscript/shared/backend/email";
import { config } from "../config.js";

const emailService = createEmailService(config);
const notifier = createNotifier({ sendEmail: emailService.sendEmail });

export const notifyUser = notifier.notifyUser;
