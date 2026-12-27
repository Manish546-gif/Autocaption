import { chromium, expect } from "@playwright/test";
import { parseEnv } from "node:util";
import {
  mkdtempSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  statSync,
  rmSync,
} from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { randomUUID } from "node:crypto";
import { execFileSync } from "node:child_process";
import { startMongo } from "../infra/mongo";
import { start } from "../apps/api/server";
import { close, db } from "../packages/db";
import { run } from "../apps/workers/src/worker";
async function main() {
  mkdirSync(".local", { recursive: true });
  const root = mkdtempSync(join(tmpdir(), "editor-check-"));
  Object.assign(process.env, {
    STUDIO_LOCAL: "1",
    NODE_ENV: "test",
    MEDIA_ROOT: root,
    PORT: process.env.TEST_MIX && !process.env.TEST_DEPTH ? "31546" : "31545",
    APP_ORIGIN:
      process.env.TEST_MIX && !process.env.TEST_DEPTH
        ? "http://127.0.0.1:31546"
        : "http://127.0.0.1:31545",
    TRANSCRIPTION_PROVIDER: "local",
  });
  const fallback = !!process.env.TEST_FALLBACK;
  const live = process.env.TEST_LIVE_R2 === "1";
  const hosted = live || fallback || !!process.env.TEST_VEED;
  const { r2FixtureEnv, fakeBucket } = await import("./r2-fixture");
  if (live) {
    if (
      fallback ||
      process.env.TEST_R2 ||
      process.env.TEST_VEED ||
      !process.env.EDITOR_VIDEO
    )
      throw Error("Live R2 requires explicit EDITOR_VIDEO and no fixtures");
    const config = parseEnv(readFileSync(".env", "utf8"));
    for (const [key, value] of Object.entries(config))
      if ((key.startsWith("R2_") || key === "VEED_API_KEY") && value)
        process.env[key] = value;
    const { r2Status } = await import("../packages/infrastructure/r2");
    if (r2Status() !== "configured" || !process.env.VEED_API_KEY)
      throw Error("Configure R2 and VEED before running live tests");
  } else {
    process.env.VEED_API_KEY = hosted ? "test-only" : "";
    process.env.VEED_PUBLIC_ORIGIN = "https://video.example.test";
    for (const k of Object.keys(r2FixtureEnv)) delete process.env[k];
    if (process.env.TEST_R2) Object.assign(process.env, r2FixtureEnv);
  }
  const rs = await startMongo();
  const server = await start();
  const workers = new Set<Promise<void>>();
  const timer = setInterval(() => {
    const task = run();
    workers.add(task);
    task.finally(() => workers.delete(task));
  }, 500);
  const b = await chromium.launch({
    channel: process.env.CHROME_CHANNEL || "chrome",
  });
  const page = await b.newPage({
    baseURL: process.env.APP_ORIGIN,
    viewport: { width: 1430, height: 940 },
  });
  const errors: string[] = [];
  page.on("pageerror", (e) => {
    errors.push(e.message);
    console.log(e.message);
  });
  page.on("console", (m) => {
    if (m.type() === "error") console.log(m.text().slice(0, 250));
  });
  page.setDefaultTimeout(10000);
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  try {
    await page.goto(process.env.APP_ORIGIN!);
    await button("Create account").click();
    await page.getByLabel("Email address").fill("editor@example.test");
    await page.getByLabel("Password").fill("test-password-only");
    await button("Create account").click();
    await button("Projects").waitFor();
    const file = process.env.EDITOR_VIDEO || join(root, "Portrait.mp4");
    if (!process.env.EDITOR_VIDEO)
      execFileSync(
        require("@ffmpeg-installer/ffmpeg").path,
        [
          "-v",
          "error",
          "-f",
          "lavfi",
          "-i",
          "testsrc2=size=360x640:duration=6",
          "-c:v",
          "libx264",
          file,
        ],
        { windowsHide: true },
      );
    await page.locator("input[type=file]").setInputFiles(file);
    await page.getByText("ready", { exact: true }).waitFor({ timeout: 45000 });
    const p = (await db.projects.findOne({}))!;
    const id = randomUUID();
    const words = process.env.EDITOR_TRANSCRIPT
      ? JSON.parse(readFileSync(process.env.EDITOR_TRANSCRIPT, "utf8")).words
      : "Every word deserves a little space.".split(" ").map((text, i) => ({
          id: randomUUID(),
          text,
          startMs: i * 700 + 500,
          endMs: i * 700 + 1100,
          confidence: null,
        }));
    await db.transcripts.insertOne({
      _id: id,
      project: p._id,
      owner: p.owner,
      provider: "test",
      model: "fixture",
      language: "en",
      words,
      created: new Date(),
    });
    await db.projects.updateOne({ _id: p._id }, { $set: { transcript: id } });
    const url = "/api/projects/" + p._id;
    const partial = await page.request.get(url + "/media", {
      headers: { Range: "bytes=0-15" },
    });
    expect(partial.status()).toBe(206);
    expect((await partial.body()).length).toBe(16);
    expect(partial.headers()["content-range"]).toBe(
      "bytes 0-15/" + statSync(file).size,
    );
    const doc = await (await page.request.get(url + "/editor")).json();
    const second = await b.newContext();
    const origin = process.env.APP_ORIGIN!;
    await second.request.post(origin + "/api/auth/signup", {
      headers: { origin },
      data: { email: "outsider@example.test", password: "second-test-only" },
    });
    for (const path of ["/media", "/editor"])
      expect((await second.request.get(origin + url + path)).status()).toBe(
        404,
      );
    const save = { version: 0, transcript: id, document: doc.document };
    expect(
      (
        await second.request.put(origin + url + "/editor", {
          headers: { origin },
          data: save,
        })
      ).status(),
    ).toBe(404);

    const dragFixture = process.env.TEST_DRAG_FIXTURE;
    if (dragFixture) {
      const fixture = JSON.parse(readFileSync(dragFixture, "utf8"));
      const source = fixture.items.find(
        (v: { id: string }) =>
          v.id === (process.env.DRAG_STYLE ?? "whitestair-estate"),
      );
      const response = await page.request.put(origin + url + "/editor", {
        headers: { origin },
        data: { ...save, document: source.doc },
      });
      expect(response.status()).toBe(200);
      await page.route("**/depth?provider=*", (r) =>
        r.fulfill({
          json: {
            state: "succeeded",
            mask: { ...fixture.mask, url: "/fixture-mask/" },
          },
        }),
      );
      await page.route("**/fixture-mask/*", (r) =>
        r.fulfill({
          contentType: "image/png",
          path: join(
            process.env.TEST_MASK_DIR!,
            String(Number(r.request().url().split("/").at(-1))),
          ),
        }),
      );
    }
    await button("Refresh").click();
    await button("Open editor").click();
    const layer = page.locator(".screen [data-layer]").first();
    await layer.waitFor();
    await page.waitForFunction(
      () => document.querySelector("video")!.readyState >= 2,
    );
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(450);
    const slider = page.getByRole("slider", { name: "Playhead" });
    const frame = Number(await slider.inputValue());
    console.log("Initial caption", await layer.textContent(), frame);
    await page.screenshot({
      path: ".local/editor.png",
      animations: "disabled",
    });
    if (dragFixture && process.env.TEST_ALL_GESTURES) {
      const { depthGestures } = await import("./depthGestures");
      await depthGestures(page, dragFixture, url, origin);
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (dragFixture) {
      await button("Depth").click();
      await slider.fill("295");
      const title = page
        .locator(".screen [data-protected] [data-word]")
        .first();
      await title.waitFor({ timeout: 7000 });
      await page.waitForTimeout(500);
      const rect = async () => {
        const r = (await title.boundingBox())!;
        return {
          x: r.x + r.width / 2,
          y: r.y + r.height / 2,
          w: r.width,
          h: r.height,
        };
      };
      const drag = async (x: number, y: number, dx: number, dy: number) => {
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(x + dx, y + dy, { steps: 10 });
        await page.mouse.up();
        await page.waitForTimeout(420);
      };
      const before = await rect();
      console.log(
        "Selected",
        await title.textContent(),
        before,
        await title.evaluate((el) => getComputedStyle(el).pointerEvents),
      );
      const offset =
        before.x >
        (await page.locator(".screen").boundingBox())!.x +
          (await page.locator(".screen").boundingBox())!.width / 2
          ? -60
          : 60;
      await drag(before.x, before.y, offset, 0);
      const moved = await rect();
      console.log("After drag", moved);
      await drag(
        moved.x + moved.w / 2 - 2,
        moved.y + moved.h / 2 - 2,
        -17,
        -11,
      );
      const smaller = await rect();
      console.log("After resize", smaller);
      await button("Saved").waitFor({ timeout: 6000 });
      const saved = (
        await (await page.request.get(origin + url + "/editor")).json()
      ).document;
      writeFileSync(
        ".local/drag-" + saved.template.id + ".json",
        JSON.stringify(saved),
      );
      await page
        .locator(".screen")
        .screenshot({ path: ".local/drag-" + saved.template.id + ".png" });
      expect((moved.x - before.x) * Math.sign(offset)).toBeGreaterThan(14);
      expect(smaller.w).toBeLessThan(0.95 * moved.w);
      const scaleControl = page.getByRole("slider", {
        name: "Depth word size",
      });
      await expect(scaleControl).toBeVisible();
      await scaleControl.fill("55");
      await page.waitForTimeout(300);
      expect((await rect()).w).toBeLessThan(smaller.w);
      await button("Reset position & size").click();
      await page.waitForTimeout(350);
      const restored = await rect();
      expect(Math.abs(restored.x - before.x)).toBeLessThan(2);
      expect(Math.abs(restored.w - before.w)).toBeLessThan(2);
      console.log("Reset", restored);
      expect(errors).toEqual([]);
      await second.close();
      return;
    }
    if (process.env.TEST_LIBRARY) {
      await button("Video FX").click();
      await button("Whole video").click();
      const shelf = page.locator(".archiveFx");
      await expect(shelf).toBeVisible();
      const category = page.getByLabel("Reference category"),
        site = page.getByLabel("Reference site"),
        search = page.getByLabel("Search references");
      await site.selectOption("Moonshot");
      await search.fill("Snow");
      await button("Apply Moonshot Snow").click();
      await expect(page.locator(".screen canvas").first()).toBeVisible();
      await category.selectOption("caption");
      await site.selectOption("Captions");
      await search.fill("Medusa");
      await button("Apply Captions Medusa").click();
      await category.selectOption("motion");
      await search.fill("Slide Carousel");
      await button("Apply Whitestair Slide Carousel").click();
      await expect(
        page.locator('.screen video[src*="motion-whitestair-"]').first(),
      ).toBeVisible();
      await button("Saved").waitFor();
      const saved = (
        await (await page.request.get(origin + url + "/editor")).json()
      ).document;
      expect(saved.mediaCues[0].label).toBe("Slide Carousel");
      expect(saved.videoCues[0].name).toBe("Moonshot · Snow");
      expect(saved.template.name).toBe("Medusa");
      await page.screenshot({ path: ".local/depth-review/shelf.png" });
      await category.selectOption("fx");
      await site.selectOption("Moonshot");
      await search.fill("It's On");
      await button("Apply Moonshot Announcement Its On").click();
      await page.locator(".editStory summary").click();
      await page.getByLabel("It's On line 2").fill("WINTER MARKET");
      await slider.fill("361");
      await expect(page.locator("[data-story]").first()).toContainText(
        "WINTER MARKET",
      );
      await button("Saved").waitFor();
      const edited = (
        await (await page.request.get(origin + url + "/editor")).json()
      ).document;
      expect(
        edited.videoCues.find((v: { name: string }) => v.name === "It's On")
          .copy[1],
      ).toBe("WINTER MARKET");
      await second.close();
      expect(errors).toEqual([]);
      console.log("Three reference sites applied and saved");
      return;
    }
    async function generateMask() {
      const depth = url + "/depth";
      await button("Depth").click();
      if (hosted) await button("VEED · Refined").click();
      const created = page.waitForResponse(
        (r) => r.url().endsWith("/depth") && r.request().method() === "POST",
      );
      await button(
        hosted ? "Create mask · 1 coin" : "Create mask · Free",
      ).click();
      const j = await (await created).json();
      expect(j.state).toBe("queued");
      const request = () =>
        page.request.post(depth, {
          headers: { origin },
          data: {
            cost: hosted ? 1 : 0,
            provider: hosted ? "veed" : "modnet",
            requestId: randomUUID(),
          },
        });
      expect((await (await request()).json()).job).toBe(j.job);
      const { dispatchSegment } = await import("../apps/workers/src/segment");
      if (hosted && !live) {
        const { processSegment } = await import("../apps/workers/src/segment");
        const { fixtureVeed } = await import("./veed-fixture");
        const bucket = process.env.TEST_R2 ? fakeBucket() : undefined;
        let inputPath = "";
        const fixture = fixtureVeed(
          fallback ? Buffer.alloc(0) : readFileSync(process.env.TEST_VEED!),
          async (source) => {
            if (bucket) {
              expect(source.origin).toBe(bucket.origin);
              const check = await fetch(source, {
                headers: { Range: "bytes=0-15" },
              });
              expect(check.status).toBe(206);
              expect(bucket.bytes().toString("ascii", 4, 8)).toBe("ftyp");
              return;
            }
            inputPath = source.pathname;
            const sample = await page.request.get(inputPath, {
              headers: { Range: "bytes=0-15" },
            });
            expect(sample.status()).toBe(206);
            expect((await sample.body()).length).toBe(16);
          },
        );
        try {
          await processSegment(j.job, fixture.transport);
        } finally {
          bucket?.close();
        }
        expect(fixture.calls()).toBe(1);
        if (bucket) {
          expect(bucket.reads()).toBe(2);
          expect(bucket.removed()).toBe(true);
          console.log("Staged and removed", bucket.bytes().length, "bytes");
        } else {
          expect(inputPath).toMatch(/^\/api\/veed-input\//);
          expect((await page.request.get(inputPath)).status()).toBe(404);
        }
      } else await dispatchSegment();
      if (fallback) {
        const info = await (
          await page.request.get(depth + "?provider=veed")
        ).json();
        expect(info.fallback).toBe(true);
        expect(info.job).not.toBe(j.job);
        expect(info.state).toBe("queued");
        expect(
          await db.ledger.countDocuments({ job: j.job, reason: "refund" }),
        ).toBe(1);
        await dispatchSegment();
        expect(await db.ledger.countDocuments({ job: info.job })).toBe(0);
      }
      const ready = await (
        await (fallback || live
          ? page.request.get(depth + "?provider=veed")
          : request())
      ).json();
      console.log("Mask", ready.state, ready.error);
      if (live)
        expect(ready).toMatchObject({
          state: "ready",
          provider: "veed",
          fallback: false,
        });
      if (!fallback) expect(ready.job).toBe(j.job);
      expect(ready.cost).toBe(0);
      expect(
        (await second.request.get(origin + ready.mask.url + "0")).status(),
      ).toBe(404);
      expect(
        (await page.request.get(ready.mask.url + ready.mask.count)).status(),
      ).toBe(404);
      await expect(button("Send behind")).toBeEnabled();
      return j;
    }
    async function exportTest(name: string) {
      if (process.env.TEST_EXPORT) {
        await button("Export").click();
        await button("720p").click();
        const queued = page.waitForResponse(
          (r) =>
            r.url().endsWith("/exports") && r.request().method() === "POST",
        );
        await button("Render MP4").click();
        const job = await (await queued).json();
        expect(job.state).toBe("queued");
        const { dispatchRender } = await import("../apps/workers/src/render");
        await dispatchRender();
        expect((await db.jobs.findOne({ _id: job.id }))?.state).toBe(
          "succeeded",
        );
        const result = page.waitForEvent("download");
        await page.getByRole("link", { name: "Download MP4" }).click();
        const download = await result;
        const path = ".local/" + name + ".mp4";
        if ((await download.failure()) === "canceled") {
          const response = await page.request.get(download.url());
          expect(response.status()).toBe(200);
          const data = await response.body();
          expect(data.toString("ascii", 4, 8)).toBe("ftyp");
          writeFileSync(path, data);
          console.log(
            "Verified authenticated MP4 response after browser cancellation",
          );
        } else await download.saveAs(path);
        console.log(name, "export downloaded");
      }
    }
    if (hosted) {
      const j = await generateMask();
      await button("Add depth title").click();
      await page.locator("[data-matte]").waitFor();
      await button("Saved").waitFor();
      await page.locator(".looks").evaluate((e) => {
        e.scrollTop = 0;
      });
      await page.screenshot({
        path: live
          ? ".local/r2-live-preview.png"
          : fallback
            ? ".local/fallback10.png"
            : process.env.TEST_R2
              ? ".local/r2-preview.png"
              : ".local/direct-preview.png",
      });
      expect(await db.ledger.countDocuments({ job: j.job })).toBe(
        fallback ? 2 : 1,
      );
      await exportTest(
        live
          ? "r2-live"
          : fallback
            ? "fallback10"
            : process.env.TEST_R2
              ? "r2-export"
              : "direct-veed-export",
      );
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (process.env.TEST_REFERENCES) {
      const sources = page.getByRole("group", { name: "Template sources" });
      const more = page.locator(".moreStudies");
      while (await more.count()) await more.click();
      const { templates } = await import("../packages/templates");
      await expect(page.locator(".preset")).toHaveCount(templates.length);
      await expect(page.locator(".preset:not(:has([data-glyph]))")).toHaveCount(
        1,
      );
      for (const [source, name] of [
        ["Moonshot", "Karaoke"],
        ["Captions", "Bulletin"],
        ["Whitestair", "Ransom Note"],
        ["Reel", "Gold reveal"],
      ]) {
        await sources
          .getByRole("button", { name: source, exact: true })
          .click();
        await page
          .getByRole("searchbox", { name: "Search templates" })
          .fill(name);
        await button(source + " · " + name).click();
        await button("Saved").waitFor();
        await page.evaluate(() => document.fonts.ready);
        await page.locator(".screen [data-word]").first().waitFor();
        await button("Templates").click();
      }
      await button("Add motion graphic").click();
      await page
        .getByLabel("Motion graphic", { exact: true })
        .selectOption("Bars");
      await page.getByLabel("Overlay content").fill("16,38,24,79");
      await button("Saved").waitFor();
      await expect(page.locator(".screen [data-overlay] i")).toHaveCount(4);
      await second.close();
      expect(errors).toEqual([]);
      console.log("Passed reference shelves, overlay editing and autosave");
      return;
    }
    if (process.env.TEST_LETTERING) {
      for (const style of [
        "Ember Stack",
        "Sunday",
        "Film Club",
        "Postcard",
        "Sky Stack",
        "Type Club",
        "Acid Tape",
        "Click Stack",
        "Frost",
        "Marker Sweep",
        "Running Light",
      ]) {
        await button(style).click();
        await button("Saved").waitFor();
        await page.evaluate(() => document.fonts.ready);
        if (style === "Running Light") {
          await slider.press("ArrowRight");
          await expect(page.locator(".screen [data-word]").first()).toHaveCSS(
            "background-clip",
            "text",
          );
        }
        await page.locator(".screen").screenshot({
          path: ".local/style-" + style.replaceAll(" ", "") + ".png",
        });
      }
      for (const style of [
        "Orbital",
        "Wall Type",
        "Signature",
        "Horizon",
        "Press Room",
      ]) {
        await button(style).click();
        await button("Saved").waitFor();
        await page.locator(".screen").screenshot({
          path: ".local/style-" + style.replaceAll(" ", "") + ".png",
        });
        await button("Templates").click();
      }
      await button("Video FX").click();
      await button("Whole video").click();
      await button("Vibrant").click();
      const fx = page.getByRole("button", {
        name: /Video effects at .*Vibrant/,
      });
      await expect(fx).toBeVisible();
      await button("Templates").click();
      await fx.click();
      await button("Remove Vibrant").click();
      await expect(fx).toHaveCount(0);
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (process.env.TEST_STUDIO_FX) {
      await button("Click Stack").click();
      await button("Saved").waitFor();
      await page.screenshot({ path: ".local/click-stack.png" });
      await button("Estate Split").click();
      await generateMask();
      await page.locator("[data-matte] [data-word]").first().waitFor();
      const toggle = page.getByRole("checkbox", {
        name: "Auto-fit depth text",
      });
      const matte = page.locator("[data-matte][data-protected]");
      await expect(toggle).toBeChecked();
      await matte.waitFor();
      // The rear plane must have exactly one alpha sheet. Extra gradient
      // layers would paint covered letters back across the speaker.
      await expect(matte).toHaveCSS("mask-image", /^url\("[^"]+"\)$/);
      await expect(matte).toHaveCSS("mask-mode", "alpha");
      await expect(matte).toHaveCSS("mask-repeat", "no-repeat");
      await page
        .locator(".screen")
        .screenshot({ path: ".local/protected-preview.png" });
      await toggle.uncheck();
      await expect(matte).toHaveCount(0);
      await page
        .locator(".screen")
        .screenshot({ path: ".local/original-preview.png" });
      await toggle.check();
      await matte.waitFor();
      await button("Video FX").click();
      await button("Whole video").click();
      await button("Breathe").click();
      await button("Film look").click();
      await button("Saved").waitFor();
      await page.screenshot({ path: ".local/film-panel.png" });
      const saved = (await (await page.request.get(url + "/editor")).json())
        .document;
      expect(saved.videoCues.map((v: { name: string }) => v.name)).toEqual([
        "Breathe",
        "Film look",
      ]);
      expect(saved.protectWords).toBe(true);
      await exportTest("studio-protected");
      if (!process.env.TEST_EXPORT) {
        await button("Templates").click();
        for (const style of [
          "Orbital",
          "Wall Type",
          "Signature",
          "Horizon",
          "Press Room",
        ]) {
          await button(style).click();
          await button("Saved").waitFor();
          await page.locator("[data-matte] [data-word]").first().waitFor();
          await page.locator(".screen").screenshot({
            path: ".local/style-" + style.replaceAll(" ", "") + ".png",
          });
          await button("Templates").click();
        }
      }
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (process.env.TEST_SPLIT) {
      await button("Filter depth styles").click();
      await button("Headliner").click();
      await generateMask();
      await page.locator("[data-matte] [data-word]").first().waitFor();
      await page
        .locator(".screen [data-plane=front][data-word]")
        .first()
        .waitFor();
      await button("Saved").waitFor();
      await page.screenshot({ path: ".local/split.png" });
      await button("Templates").click();
      await page.screenshot({ path: ".local/gallery11.png" });
      await exportTest("split");
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (process.env.TEST_MIX) {
      const name = process.env.TEST_DEPTH ? "mix-depth" : "mix";
      await button("Auto Mix").click();
      await button("Auto Mix Styles").click();
      await button("Saved").waitFor();
      const get = async () =>
        (await (await page.request.get(url + "/editor")).json()).document;
      expect((await get()).mix.pack).toBe("citrus-rush");
      await button("Undo").click();
      await expect(button("Apply Citrus Rush")).toHaveAttribute(
        "aria-pressed",
        "false",
      );
      await button("Redo").click();
      await expect(button("Apply Citrus Rush")).toHaveAttribute(
        "aria-pressed",
        "true",
      );
      await button("Subtle").click();
      for (const tile of await page.locator(".mixTile").all()) {
        await tile.click();
        await expect(tile).toHaveAttribute("aria-pressed", "true");
      }
      await button("Wild").click();
      await button("Apply Citrus Rush").click();
      await button("Saved").waitFor();
      const mixed = await get();
      expect(mixed.mix.intensity).toBe("Wild");
      expect(mixed.words.length).toBe(words.length);
      expect(mixed.words[0].mixStyle.emphasis).toBe(true);
      console.log(
        "8 packs, undo, redo, intensity, saved words",
        mixed.words.length,
      );
      await page.screenshot({ path: ".local/" + name + "-wide.png" });
      await page.setViewportSize({ width: 390, height: 840 });
      await page.screenshot({ path: ".local/" + name + "-mobile.png" });
      expect(
        await page
          .locator("dialog")
          .evaluate((e) => e.scrollWidth <= e.clientWidth),
      ).toBe(true);
      await page.setViewportSize({ width: 1430, height: 940 });
      await page.locator(".mixWords button").last().click();
      await expect(slider).not.toHaveValue(String(frame));
      await page.locator(".mixWords button").first().click();
      if (process.env.TEST_DEPTH) {
        const j = await generateMask();
        await button("Auto Mix").click();
        await button("Behind person").click();
        await page.locator("[data-matte] [data-word]").first().waitFor();
        await button("Saved").waitFor();
        expect((await get()).mix.behind).toBe(true);
        expect(await db.ledger.countDocuments({ job: j.job })).toBe(
          hosted ? 1 : 0,
        );
      }
      await page.mouse.move(20, 20);
      await page.waitForTimeout(350);
      await page.screenshot({ path: ".local/" + name + ".png" });
      console.log("Passed mobile, focus seek and preview");
      await exportTest(name);
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (process.env.TEST_DEPTH) {
      const j = await generateMask();
      await button("Templates").click();
      await button("Overhead").click();

      await page.locator("[data-matte] [data-word]").first().waitFor();
      await button("Saved").waitFor();
      await page.screenshot({ path: ".local/overhead.png" });
      await button("Undo").click();
      await button("Whole sequence").click();
      await button("Send behind").click();
      await page.locator("[data-matte]").waitFor();
      await button("Bring forward").click();
      await button("Add depth title").click();
      await button("Saved").waitFor();
      const toggle = page.getByRole("switch", { name: "Behind person" });
      await toggle.click();
      await page.waitForTimeout(350);
      await page.screenshot({ path: ".local/depth-front.png" });
      await toggle.click();
      await button("Saved").waitFor();
      expect(
        (await (await page.request.get(url + "/editor")).json()).document.depth,
      ).toBe(true);
      await page.screenshot({ path: ".local/depth.png" });
      expect(await db.ledger.countDocuments({ job: j.job })).toBe(
        hosted ? 1 : 0,
      );
      console.log("Passed reuse, isolation, placement, save and debit");
      await exportTest("depth");
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (process.env.TEST_TIMELINE) {
      const clip = (i: number) => page.locator('[data-clip="' + i + '"]');
      await page.locator(".sound img").waitFor({ timeout: 30000 });
      await expect
        .poll(() =>
          page.locator(".sound img").evaluate((el: any) => el.naturalWidth),
        )
        .toBeGreaterThan(10);
      expect(
        (await second.request.get(origin + url + "/overview/film")).status(),
      ).toBe(404);
      await button("Ember Stack").click();
      await page.getByTitle("Fit timeline").click();
      await clip(0).click();
      await page.keyboard.press("s");
      await expect(page.locator("[data-clip]")).toHaveCount(words.length + 1);
      await page.keyboard.press("Control+z");
      await expect(page.locator("[data-clip]")).toHaveCount(words.length);
      if (file.includes("whitestair"))
        for (let i = 0; i < 6; i++) await page.getByTitle("Zoom in").click();
      async function dragBlock(sel: string, dx: number, dy: number) {
        const box = (await page.locator(sel).boundingBox())!;
        const x = box.x + box.width / 2,
          y = box.y + box.height / 2;
        await page.mouse.move(x, y);
        await page.mouse.down();
        await page.mouse.move(x + dx, y + dy, { steps: 6 });
        await page.mouse.up();
      }
      await dragBlock('[data-clip="0"] [data-edge=right]', -16, 0);
      await dragBlock('[data-clip="0"]', 9, 33);
      await expect(page.locator('.behind [data-clip="0"]')).toHaveCount(1);
      await page.getByTitle("Add keyframe", { exact: true }).click();
      await button("Save keyframe").click();
      await expect(clip(0).locator(".diamond")).toHaveCount(1);
      await page.getByTitle("Word effects", { exact: true }).click();
      await page.getByLabel("Effect loop").selectOption("pulse");
      await button("Close controls").click();
      await page.getByTitle("Add text", { exact: true }).click();
      await page.getByLabel("Overlay content").fill("ACCESS FOR ALL");
      await button("Close controls").click();
      await page.getByTitle("Add emoji", { exact: true }).click();
      await button("Close controls").click();
      await button("Saved").waitFor();
      await button("Back to projects").click();
      await button("Open editor").click();
      await expect(page.locator("[data-item]")).toHaveCount(2);
      await expect(page.locator('.behind [data-clip="0"]')).toHaveCount(1);
      await expect(clip(0).locator(".diamond")).toHaveCount(1);
      await page.getByTitle("Fit timeline").click();
      await page.waitForTimeout(500);
      await page.screenshot({
        path: file.includes("whitestair")
          ? ".local/whitestair7.png"
          : ".local/timeline.png",
      });
      await page.setViewportSize({ width: 390, height: 844 });
      expect(
        await page
          .locator("dialog")
          .evaluate((e) => e.scrollWidth <= e.clientWidth),
      ).toBe(true);
      await page.setViewportSize({ width: 1430, height: 940 });
      console.log(
        "Passed media, block actions, layer, keyframes, overlays, undo, mobile, reopen",
      );
      await exportTest("timeline");
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    if (process.env.TEST_WORDS) {
      await button("Transcript").click();
      await button("Ember Stack").click();
      await page.locator('.tokens [data-index="1"]').click();
      await button("Phrase").click();
      await expect(page.locator(".tokens .picked")).toHaveCount(3);
      await button("Word").click();
      const selectedWord = layer.locator("[data-picked]").first();
      const box = await selectedWord.boundingBox();
      if (!box) throw Error("Missing selection");
      const x = box.x + box.width / 2,
        y = box.y + box.height / 2;
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + 26, y - 35, { steps: 6 });
      await page.mouse.up();
      await button("Pose").click();
      await expect(page.getByLabel("x", { exact: true })).not.toHaveValue("0");
      await button("Undo").click();
      const corner = await selectedWord.boundingBox();
      if (!corner) throw Error("Missing selection");
      await page.mouse.move(
        corner.x + corner.width - 1,
        corner.y + corner.height - 1,
      );
      await page.mouse.down();
      await page.mouse.move(
        corner.x + corner.width + 18,
        corner.y + corner.height + 15,
        { steps: 5 },
      );
      await page.mouse.up();
      await expect(page.getByLabel("scale", { exact: true })).not.toHaveValue(
        "1",
      );
      await button("Undo").click();
      await button("Line").click();
      await button("Word").click();
      await button("Transitions").click();
      await button("Entry bounce").click();
      await button("Pause").click();
      await button("Undo").click();
      await button("Templates").click();
      await page.locator(".looks").evaluate((e) => (e.scrollTop = 0));
      await page.locator(".looks").evaluate((e) => (e.scrollTop = 0));
      await page.waitForTimeout(320);
      await page.screenshot({ path: ".local/gallery6.png" });
      await button("Read Along").click();
      const token = (i: number) =>
        page.locator('.tokens [data-index="' + i + '"]');
      await page.locator('.tokens [data-index="0"]').click();
      await layer.locator("[data-word]").first().click();
      await button("Look Neon").waitFor();
      const styles = [
        "Ink",
        "Plain",
        "Neon",
        "Gradient",
        "3D",
        "Sticker",
        "Sweep",
        "Marker",
      ];
      for (let i = 0; i < styles.length; i++) {
        await token(i).click();
        await button("Look " + styles[i]).click();
        if (i === 2) {
          await button("Motion").click();
          await page
            .getByLabel("Entry", { exact: true })
            .selectOption("bounce");
          await page.getByLabel("Loop", { exact: true }).selectOption("pulse");
          await button("Type").click();
        }
      }
      await token(5).click();
      await button("Copy style").click();
      await token(8).click();
      await button("Paste style").click();
      await expect(layer.locator('[data-look="sticker"]')).toHaveCount(1);
      await button("Reset to template").click();
      await button("Undo").click();
      await expect(layer.locator('[data-look="sticker"]')).toHaveCount(1);
      await button("Redo").click();
      await token(0).click();
      await token(7).click({ modifiers: ["Shift"] });
      await button("My Style").click();
      await button("Save My Style").click();
      await page.getByText("Saved My Style", { exact: true }).waitFor();
      const packs = await (await page.request.get("/api/styles")).json();
      expect(packs.length).toBe(1);
      expect(
        (
          await second.request.get(origin + "/api/styles/" + packs[0].id)
        ).status(),
      ).toBe(404);
      const download = page.waitForEvent("download");
      await button("Export JSON").click();
      const pack = await (await download).path();
      await token(0).click();
      await token(words.length - 1).click({ modifiers: ["Shift"] });
      await page.locator(".wordLab input[type=file]").setInputFiles(pack!);
      await page.getByText("Applied My Style").waitFor();
      await button("Type").click();
      await token(5).click();
      await button("Saved").waitFor();
      await button("Back to projects").click();
      await button("Open editor").click();
      await button("Transcript").click();
      await token(5).click();
      await expect(layer.locator("[data-look=sticker]")).toHaveCount(1);
      await page.waitForTimeout(500);
      await page.screenshot({ path: ".local/words6.png" });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({
        path: ".local/words6-mobile.png",
        fullPage: true,
      });
      expect(
        await page
          .locator("dialog")
          .evaluate((e) => e.scrollWidth <= e.clientWidth),
      ).toBe(true);
      await page.setViewportSize({ width: 1430, height: 940 });
      console.log(
        "Passed video selection, mixed styling, paste/reset, undo, private packs, JSON, persistence and mobile",
      );
      if (process.env.TEST_EXPORT) {
        await button("Export").click();
        await button("720p").click();
        await button(file.includes("Speaker") ? "9:16" : "16:9").click();
        const queue = page.waitForResponse(
          (r) =>
            r.url().endsWith("/exports") && r.request().method() === "POST",
        );
        await button("Render MP4").click();
        const job = await (await queue).json();
        expect(job.state).toBe("queued");
        const { dispatchRender } = await import("../apps/workers/src/render");
        await dispatchRender();
        expect((await db.jobs.findOne({ _id: job.id }))?.state).toBe(
          "succeeded",
        );
        const result = page.waitForEvent("download");
        await page.getByRole("link", { name: "Download MP4" }).click();
        await (
          await result
        ).saveAs(
          file.includes("Speaker")
            ? ".local/Speaker-mixed.mp4"
            : ".local/Whitestair-mixed.mp4",
        );
        console.log("Mixed style export downloaded");
      }
      await second.close();
      expect(errors).toEqual([]);
      return;
    }
    for (const [name, slug] of [
      ["Beat", "beat"],
      ["Lead Line", "lead-line"],
      ["Listing", "listing"],
      ["Quiet Box", "quiet-box"],
      ["Read Along", "read-along"],
    ]) {
      await button(name).click();
      await expect(layer).toHaveAttribute("data-layer", slug);
      expect(Number(await slider.inputValue())).toBe(frame);
    }
    await slider.press("Home");
    if (words[0].startMs > 0) await expect(layer).toHaveCount(0);
    await button("Play").click();
    await expect
      .poll(async () => Number(await slider.inputValue()), { timeout: 8000 })
      .toBeGreaterThan(frame);
    await button("Beat").click();
    await button("Pause").click();
    expect(
      await page
        .locator("video")
        .evaluate((v) => (v as HTMLVideoElement).currentTime),
    ).toBeGreaterThan(0.1);
    await button("Transcript").click();
    await button("Style").click();
    await page.getByLabel("Size", { exact: true }).press("ArrowRight");
    await page.getByLabel("Word", { exact: true }).fill("Revised");
    await button("Apply").click();
    await expect(layer).toContainText("Revised");
    await button("Undo").click();
    await expect(layer).not.toContainText("Revised");
    await button("Redo").click();
    await expect(layer).toContainText("Revised");
    await button("Saved").waitFor();
    expect(
      (
        await page.request.put(url + "/editor", {
          headers: { origin },
          data: save,
        })
      ).status(),
    ).toBe(409);
    await button("Back to projects").click();
    await button("Open editor").click();
    await expect(layer).toContainText("Revised");
    await expect(layer).toHaveAttribute("data-layer", "beat");
    if (process.env.TEST_EXPORT) {
      const { dispatchRender } = await import("../apps/workers/src/render");
      await button("Export").click();
      await button("720p").click();
      await button("16:9").click();
      await page.getByText("1280 × 720").waitFor();
      for (const format of ["SRT", "VTT"]) {
        const download = page.waitForEvent("download");
        await button(format).click();
        const path = await (await download).path();
        expect(readFileSync(path!, "utf8")).toContain("Revised");
      }
      if (process.env.TEST_RANGE) {
        await page.getByRole("button", { name: /^Set in/ }).click();
        await slider.press("Home");
        for (let i = 0; i < 60; i++) await slider.press("ArrowRight");
        await page.getByRole("button", { name: /^Set out/ }).click();
      }
      const response = page.waitForResponse(
        (r) => r.url().endsWith("/exports") && r.request().method() === "POST",
      );
      await button("Render MP4").click();
      const job = await (await response).json();
      expect(job.state).toBe("queued");
      const exportUrl = url + "/exports";
      expect(
        (
          await page.request.post(exportUrl, {
            headers: { origin },
            data: job.settings,
          })
        ).status(),
      ).toBe(409);
      expect(
        (
          await page.request.post(exportUrl, {
            headers: { origin },
            data: { ...job.settings, end: 999999 },
          })
        ).status(),
      ).toBe(422);
      if (process.env.TEST_RANGE) {
        expect(job.settings.start).toBeGreaterThan(0);
        expect(job.settings.end).toBe(61);
        const { claim, finish } = await import("../packages/services/billing");
        const first = (await claim(job.id, "render"))!;
        await finish(first, { error: "Interrupted render", retry: true });
        await db.jobs.updateOne(
          { _id: job.id },
          { $set: { lease: new Date(0) } },
        );
      }
      const rendering = dispatchRender();
      await page.getByRole("progressbar").waitFor();
      await page.waitForTimeout(2300);
      await page.screenshot({ path: ".local/export-progress.png" });
      await rendering;
      const finished = await db.jobs.findOne({ _id: job.id });
      expect(finished?.state).toBe("succeeded");
      if (process.env.TEST_RANGE) expect(finished?.attempt).toBe(2);
      const link = page.getByRole("link", { name: "Download MP4" });
      await link.waitFor();
      const path = await link.getAttribute("href");
      expect((await second.request.get(origin + path)).status()).toBe(404);
      const fileDownload = page.waitForEvent("download");
      await link.click();
      await (
        await fileDownload
      ).saveAs(
        ".local/test-" +
          (file.includes("whitestair") ? "whitestair" : "real") +
          ".mp4",
      );
      await page.screenshot({ path: ".local/export-ready.png" });
      await page.setViewportSize({ width: 390, height: 844 });
      await page.screenshot({ path: ".local/export-mobile.png" });
      expect(
        await page
          .locator("dialog")
          .evaluate((e) => e.scrollWidth <= e.clientWidth),
      ).toBe(true);
      await button("Close export").click();
      console.log(
        "Passed MP4, subtitles, progress, duplicates, invalid range and private downloads",
      );
    }
    await second.close();
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(500);
    await page.screenshot({ path: ".local/editor-mobile.png" });
    expect(
      await page
        .locator("dialog")
        .evaluate((e) => e.scrollWidth <= e.clientWidth),
    ).toBe(true);
    expect((await db.transcripts.findOne({ _id: id }))?.words[0].text).toBe(
      words[0].text,
    );
    expect(errors).toEqual([]);
    console.log(
      "Passed authenticated range playback, templates, silence, playback, undo, revision conflict, reopen, mobile and isolation",
    );
  } catch (e) {
    await page.screenshot({ path: ".local/editor-failure.png" });
    throw e;
  } finally {
    clearInterval(timer);
    await b.close();
    server.close();
    await Promise.all(workers);
    await close();
    await rs.stop();
    rmSync(root, { recursive: true, force: true });
  }
}
main().catch((e) => {
  console.error(e);
  process.exit(1);
});
