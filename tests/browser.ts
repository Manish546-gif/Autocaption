import { chromium, expect } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { mkdirSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { startMongo } from "../infra/mongo";
import { start } from "../apps/api/server";
import { db, close } from "../packages/db";
import { run } from "../apps/workers/src/worker";
import { dispatchSpeech } from "../apps/workers/src/speech";
async function test() {
  mkdirSync(".local", { recursive: true });
  const root = mkdtempSync(join(tmpdir(), "studio-ui-"));
  Object.assign(process.env, {
    STUDIO_LOCAL: "1",
    NODE_ENV: "test",
    MEDIA_ROOT: root,
    PORT: "31543",
    APP_ORIGIN: "http://127.0.0.1:31543",
    SIGNUP_BONUS_COINS: "10",
    TRANSCRIPTION_PROVIDER: "local",
    CAPTION_BILLING: "free",
  });
  const rs = await startMongo();
  const server = await start();
  const timer = setInterval(() => run(), 400);
  const speech = setInterval(() => dispatchSpeech(), 500);
  const browser = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
  });
  try {
    const p = await browser.newPage({ viewport: { width: 1250, height: 770 } });
    p.on("pageerror", (e) => console.error(e));
    p.setDefaultTimeout(12000);
    const button = (name: string) =>
      p.getByRole("button", { name, exact: true });
    await p.goto(process.env.APP_ORIGIN!);
    await button("Create account").waitFor();
    await p.screenshot({ path: ".local/login.png", animations: "disabled" });
    await button("Create account").click();
    await p.getByLabel("Email address").fill("studio@example.test");
    await p.getByLabel("Password").fill("test-password-only");
    await button("Create account").click();
    await button("10 coins").waitFor();
    await db.users.updateOne(
      { email: "studio@example.test" },
      { $set: { role: "admin" } },
    );
    await p.reload();
    const file = join(root, "Skyline.mp4");
    execFileSync(
      require("@ffmpeg-installer/ffmpeg").path,
      [
        "-loglevel",
        "error",
        "-f",
        "lavfi",
        "-i",
        "testsrc2=s=640x360:d=6",
        ...(process.env.SPEECH_FIXTURE
          ? ["-i", process.env.SPEECH_FIXTURE]
          : []),
        "-c:v",
        "libx264",
        file,
      ],
      { windowsHide: true },
    );
    await p.locator("input[type=file]").setInputFiles(file);
    await p.getByText("ready", { exact: true }).waitFor();
    await p.screenshot({ path: ".local/studio.png" });
    await p.setViewportSize({ width: 390, height: 844 });
    await p.screenshot({ path: ".local/mobile.png", fullPage: true });
    expect(await p.evaluate(() => document.documentElement.scrollWidth)).toBe(
      390,
    );
    await button("Transcribe").click();
    await button("Start transcription · 0 coins").click();
    if (process.env.SPEECH_FIXTURE) {
      await button("Word timing").waitFor({ timeout: 90000 });
      console.log(
        "Local speech result:",
        await p.locator(".prose").textContent(),
      );
      await button("Word timing").click();
      expect(await p.locator("tbody tr").count()).toBeGreaterThan(1);
      await p.screenshot({ path: ".local/words.png" });
    } else {
      await p.getByText(/Cannot extract audio/).waitFor();
    }
    await button("Close").click();
    await button("Admin").click();
    await button("Grant coins").click();
    await p.getByLabel("Coins", { exact: true }).fill("3");
    await p.getByLabel("Reason").fill("Demo");
    await button("Confirm grant").click();
    await button("13 coins").waitFor();
    await button("Credits").click();
    await p.getByText("Admin grant").waitFor();
    await button("Sign out").click();
    await button("Sign in").waitFor();
    console.log(
      "Passed signup, upload, inspection, mobile width, grant, ledger and logout",
    );
  } finally {
    clearInterval(timer);
    clearInterval(speech);
    await browser.close();
    server.close();
    await close();
    await rs.stop();
    rmSync(root, { recursive: true, force: true });
  }
}
test().catch((e) => {
  console.error(e);
  process.exit(1);
});
