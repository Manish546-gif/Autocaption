import { AppError } from "../errors.js";

export function validate(schema, source = "body") {
  return function validateInput(req, _res, next) {
    const result = schema.safeParse(source === "query" ? req.query : req.body);
    if (!result.success) {
      const details = result.error.issues.map((issue) => ({
        path: issue.path.join(".") || "(root)",
        message: issue.message,
      }));
      return next(new AppError(400, "VALIDATION_ERROR", details[0]?.message || "Check the form and try again", details));
    }
    req.validated = result.data;
    next();
  };
}

export function body(req) {
  return req.validated || req.body;
}

export function query(req) {
  return req.validated || req.query;
}

export function sendError(res, status, code, message) {
  return res.status(status).json({ error: { code, message } });
}
