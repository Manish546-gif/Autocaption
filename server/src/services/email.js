import { createEmailService, emailTemplates, formatInr } from "@subscript/shared/backend/email";
import { config } from "../config.js";

const service = createEmailService(config);

export { emailTemplates, formatInr };
export const sendEmail = service.sendEmail;
export const sendTemplate = service.sendTemplate;
