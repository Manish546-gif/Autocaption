import { api } from "./api.js";

const GIS_SRC = "https://accounts.google.com/gsi/client";

/**
 * Google sign-in configuration from the server. The server decides which
 * provider is active — the client never invents an identity.
 */
export async function getGoogleAuthConfig() {
  const config = await api.get("/api/auth/google/config");
  return {
    provider: config?.provider || "none",
    clientId: config?.clientId || null,
    mock: Boolean(config?.mock),
  };
}

function loadGoogleIdentityServices() {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Google sign-in needs a browser."));
      return;
    }
    if (window.google?.accounts?.id) {
      resolve(window.google);
      return;
    }
    const existing = document.querySelector(`script[src="${GIS_SRC}"]`);
    const script = existing || document.createElement("script");
    const onLoad = () => {
      if (window.google?.accounts?.id) resolve(window.google);
      else reject(new Error("Google Identity Services did not initialise."));
    };
    script.addEventListener("load", onLoad, { once: true });
    script.addEventListener(
      "error",
      () => reject(new Error("Google Identity Services could not be loaded.")),
      { once: true }
    );
    if (!existing) {
      script.src = GIS_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
  });
}

/**
 * Returns a credential the server can verify.
 * - local development with the mock provider: a clearly-labelled local preview
 *   identity that the server only accepts outside production;
 * - production: a real Google ID token obtained from Google Identity Services.
 */
export async function requestGoogleCredential(config) {
  if (!config || config.provider === "none") {
    throw new Error("Google sign-in is not enabled on this server.");
  }
  if (config.mock) {
    return "mock|local-preview@subscript.local|Local Preview";
  }
  if (!config.clientId) {
    throw new Error("Google sign-in is missing a client id on this server.");
  }
  const google = await loadGoogleIdentityServices();
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Google sign-in timed out.")), 120000);
    google.accounts.id.initialize({
      client_id: config.clientId,
      callback: (response) => {
        clearTimeout(timer);
        if (!response?.credential) {
          reject(new Error("Google did not return an identity token."));
          return;
        }
        resolve(response.credential);
      },
    });
    google.accounts.id.prompt((notification) => {
      const dismissed =
        notification?.isNotDisplayed?.() ||
        notification?.isSkippedMoment?.();
      if (dismissed) {
        clearTimeout(timer);
        reject(new Error("Google sign-in was dismissed."));
      }
    });
  });
}
