import crypto from "node:crypto";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import mongoose from "mongoose";
import { config } from "./config.js";
import { authOptional, assertSameOrigin } from "./security.js";
import { notFoundHandler, errorHandler } from "./errors.js";
import { requestLogger } from "./logger.js";
import authRoutes from "./routes/auth.js";
import workspaceRoutes from "./routes/workspace.js";
import projectRoutes from "./routes/projects.js";
import uploadRoutes, { tusHandler } from "./routes/uploads.js";
import billingRoutes from "./routes/billing.js";
import supportRoutes from "./routes/support.js";
import publicRoutes from "./routes/public.js";
import reviewRoutes from "./routes/review.js";
import fileRoutes from "./routes/files.js";
import adminRoutes from "./routes/admin.js";

export function createApp() {
  const app = express();
  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: true,
        directives: {
          defaultSrc: ["'self'"],
          baseUri: ["'self'"],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
          formAction: ["'self'"],
          scriptSrc: ["'self'", "'unsafe-inline'", "https://accounts.google.com"],
          styleSrc: ["'self'", "'unsafe-inline'"],
          imgSrc: ["'self'", "data:", "blob:", "https:"],
          mediaSrc: ["'self'", "data:", "blob:", "https:"],
          fontSrc: ["'self'", "data:"],
          connectSrc: ["'self'", "https://accounts.google.com", "https://*.assemblyai.com"],
          workerSrc: ["'self'", "blob:"],
          frameSrc: ["'self'", "https://accounts.google.com"],
          upgradeInsecureRequests: config.isProduction ? [] : null,
        },
      },
      crossOriginResourcePolicy: { policy: "same-site" },
    })
  );
  app.use(
    cors({
      origin: [config.clientOrigin, config.publicSiteUrl].filter(Boolean),
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "X-Requested-With", "Tus-Resumable", "Upload-Length", "Upload-Metadata", "Upload-Offset", "Authorization"],
      exposedHeaders: ["Location", "Tus-Resumable", "Upload-Offset", "Upload-Length"],
    })
  );
  app.use((req, res, next) => {
    req.id = req.get("x-request-id") || crypto.randomUUID();
    res.set("x-request-id", req.id);
    next();
  });
  app.use(requestLogger);
  app.use(cookieParser());
  app.use(authOptional);

  // tus endpoint - must be before express.json to receive raw body stream
  app.use("/api/uploads/tus", tusHandler);

  // Skip body parsing for tus routes
  app.use((req, res, next) => {
    if (req.path.startsWith("/api/uploads/tus")) return next();
    next();
  });

  app.use(
    express.json({
      limit: "2mb",
      verify: (req, _res, buffer) => {
        if (req.originalUrl.startsWith("/api/payments/webhook")) req.rawBody = Buffer.from(buffer);
      },
    })
  );
  app.use(express.urlencoded({ extended: false, limit: "64kb" }));

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: mongoose.connection.readyState === 1,
      db: ["disconnected", "connected", "connecting", "disconnecting"][mongoose.connection.readyState] || "unknown",
      providers: {
        storage: config.storageProvider,
        stt: config.sttProvider,
        payments: config.paymentsProvider,
        email: config.emailProvider,
        google: config.googleAuthProvider,
        queue: config.queueDriver,
      },
      mockMode: !config.isProduction,
      version: "1.0.0",
    });
  });

  app.use((req, _res, next) => {
    if (req.path.startsWith("/api/files/")) return next();
    try {
      assertSameOrigin(req);
      next();
    } catch (error) {
      next(error);
    }
  });

  app.use("/api", publicRoutes);
  app.use("/api", reviewRoutes);
  app.use("/api", fileRoutes);
  app.use("/api/auth", authRoutes);
  app.use("/api", workspaceRoutes);
  app.use("/api", projectRoutes);
  app.use("/api", uploadRoutes);
  app.use("/api", billingRoutes);
  app.use("/api", supportRoutes);
  app.use("/api/admin", adminRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
