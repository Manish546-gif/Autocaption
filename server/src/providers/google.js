import { OAuth2Client } from "google-auth-library";
import { config } from "../config.js";
import { badRequest } from "../errors.js";

class MockGoogleProvider {
  constructor() {
    this.name = "mock";
  }

  async verify(credential) {
    if (config.isProduction) throw new Error("Mock Google sign-in is disabled in production");
    const parts = String(credential || "").split("|");
    if (parts[0] !== "mock" || parts.length < 3) {
      throw badRequest("Mock Google credentials look like mock|email|name", undefined, "GOOGLE_INVALID");
    }
    const email = parts[1].trim().toLowerCase();
    const name = parts.slice(2).join(" ").trim() || email.split("@")[0];
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw badRequest("Mock Google email is invalid", undefined, "GOOGLE_INVALID");
    }
    return {
      sub: `mock-google-${Buffer.from(email).toString("hex").slice(0, 32)}`,
      email,
      name,
      picture: null,
      emailVerified: true,
      provider: "mock",
    };
  }
}

class RealGoogleProvider {
  constructor() {
    this.name = "google";
    this.client = new OAuth2Client(config.googleClientId);
  }

  async verify(credential) {
    let ticket;
    try {
      ticket = await this.client.verifyIdToken({
        idToken: credential,
        audience: config.googleClientId,
      });
    } catch {
      throw badRequest("Google sign-in could not be verified", undefined, "GOOGLE_INVALID");
    }
    const payload = ticket.getPayload();
    if (!payload?.email || !payload.email_verified) {
      throw badRequest("Google account has no verified email", undefined, "GOOGLE_INVALID");
    }
    return {
      sub: payload.sub,
      email: payload.email.toLowerCase(),
      name: payload.name || payload.email.split("@")[0],
      picture: payload.picture || null,
      emailVerified: true,
      provider: "google",
    };
  }
}

export function googleProvider() {
  return config.googleAuthProvider === "google" ? new RealGoogleProvider() : new MockGoogleProvider();
}
