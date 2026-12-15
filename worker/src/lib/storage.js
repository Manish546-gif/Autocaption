import { createStorage } from "@subscript/shared/backend/storage";
import { config } from "../config.js";

export const storage = createStorage(config);
