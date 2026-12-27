import type { Page } from "@playwright/test";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import type { CaptionDocument } from "../packages/templates";

type Fixture = {
  items: { id: string; doc: CaptionDocument; name: string; source: string }[];
};
type Box = { x: number; y: number; w: number; h: number };
export async function depthGestures(
  page: Page,
  fixturePath: string,
  url: string,
  origin: string,
) {
  const root = ".local/depth-review/gestures";
  mkdirSync(root, { recursive: true });
  const items = (JSON.parse(readFileSync(fixturePath, "utf8")) as Fixture)
    .items;
  const first = Number(process.env.DRAG_FIRST ?? 0),
    last = Number(process.env.DRAG_LAST ?? items.length);
  const only = process.env.DRAG_IDS?.split(",").map(Number);
  const button = (name: string) =>
    page.getByRole("button", { name, exact: true });
  const wait = async () =>
    page.evaluate(
      () =>
        new Promise<void>((finish) =>
          requestAnimationFrame(() => requestAnimationFrame(() => finish())),
        ),
    );
  const drag = async (x: number, y: number, dx: number, dy: number) => {
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y + dy, { steps: 5 });
    await page.mouse.up();
    await wait();
  };
  const screen = page.locator(".screen");
  const report = [];
  for (let n = 0; n < last; n++) {
    if (n < first || (only && !only.includes(n))) continue;
    const started = Date.now();
    const item = items[n],
      frame = Number(process.env.DRAG_FRAME ?? 295);
    if (n !== 0 || report.length) {
      await button("Back to projects").click();
      const prev = await (
        await page.request.get(origin + url + "/editor")
      ).json();
      const r = await page.request.put(origin + url + "/editor", {
        headers: { origin },
        data: {
          version: prev.version,
          transcript: prev.transcript,
          document: item.doc,
        },
      });
      if (!r.ok())
        throw Error("Could not load " + item.name + " " + r.status());
      await button("Open editor").click();
    }
    await button("Depth").click();
    await page.getByRole("slider", { name: "Playhead" }).fill(String(frame));
    const layer = screen.locator('[data-protected="' + frame + '"]');
    await layer.first().waitFor({ timeout: 7000 });
    await page.waitForFunction(() => {
      const video = document.querySelector(".screen video") as HTMLVideoElement;
      return !!video && video.readyState >= 2 && !video.seeking;
    });
    await page.evaluate(() => document.fonts.ready);
    await wait();
    await page.waitForTimeout(105);
    if (!report.length) {
      const overlap = page.getByRole("slider", {
        name: "Headline overlap",
        exact: true,
      });
      await button("Keep clear").click();
      await overlap.waitFor({ state: "hidden" });
      await button("Overlap").click();
      await overlap.fill("25");
      await wait();
      const title = layer.locator("[data-depth-title][data-fitted]").first();
      const low = (await title.count()) ? await title.boundingBox() : null;
      await overlap.fill("70");
      await wait();
      const high = low ? await title.boundingBox() : null;
      if (low && high && Math.abs(low.y - high.y) < 1)
        throw Error("Overlap slider did not move the headline");
      await button("Reset overlap").click();
      await wait();
      await button("Saved").waitFor();
      const saved = (
        await (await page.request.get(origin + url + "/editor")).json()
      ).document;
      if (saved.depthMode !== "overlap" || saved.depthOverlap !== undefined)
        throw Error("Overlap setting did not persist");
      await page.screenshot({ path: ".local/depth-review/panel7.png" });
    }
    const words = layer.locator("[data-word]");
    const choices = await words.evaluateAll((list) =>
      list.map((el, i) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(
          r.x + r.width / 2,
          r.y + r.height / 2,
        );
        return {
          i,
          text: el.textContent,
          id: el.getAttribute("data-word"),
          w: r.width,
          hit: hit?.closest("[data-word]") === el,
          opacity: Number(getComputedStyle(el).opacity),
        };
      }),
    );
    const pick = choices
      .filter((v) => v.hit && v.opacity > 0.35 && v.w > 12)
      .sort((a, b) => b.w - a.w)[0];
    if (!pick) {
      console.log("No target", n, choices);
      report.push({ n, ok: false });
      continue;
    }
    const word = words.nth(pick.i);
    const rect = async (): Promise<Box> => {
      const r = (await word.boundingBox())!;
      return {
        x: r.x + r.width / 2,
        y: r.y + r.height / 2,
        w: r.width,
        h: r.height,
      };
    };
    const capture = async (stage: string) =>
      screen.screenshot({
        path: root + "/" + item.id + "-" + stage + ".jpg",
        type: "jpeg",
        quality: 87,
      });
    const before = await rect(),
      stage = (await screen.boundingBox())!;
    await capture("before");
    const dx = before.x > stage.x + stage.width / 2 ? -56 : 56;
    await drag(before.x, before.y, dx, 0);
    let moved = await rect();
    let motion = Math.hypot(moved.x - before.x, moved.y - before.y);
    if (motion < 7) {
      await drag(
        moved.x,
        moved.y,
        0,
        moved.y > stage.y + stage.height * 0.16 ? -44 : 44,
      );
      moved = await rect();
      motion = Math.hypot(moved.x - before.x, moved.y - before.y);
    }
    await capture("moved");
    const grip = await screen.locator("[data-depth-grip]").boundingBox();
    if (grip)
      await drag(
        grip.x + grip.width / 2,
        grip.y + grip.height / 2,
        -0.19 * moved.w,
        -0.19 * moved.h,
      );
    const resized = await rect();
    await capture("resized");
    await button("Saved").waitFor({ timeout: 7000 });
    const saved = (
      await (await page.request.get(origin + url + "/editor")).json()
    ).document as CaptionDocument;
    const transform = saved.words.find((w) => w.id === pick.id)?.styleOverride
      ?.transform;
    const ok =
      !!grip &&
      motion >= 5 &&
      resized.w < moved.w * 0.95 &&
      saved.template.id === item.id &&
      !!transform?.scale &&
      !!(transform.x || transform.y);
    const result = {
      n,
      id: item.id,
      frame,
      text: pick.text,
      before,
      moved,
      resized,
      transform,
      motion,
      ok,
    };
    report.push(result);
    writeFileSync(
      root + "/" + item.id + ".json",
      JSON.stringify({ result, saved }),
    );
    console.log(
      n,
      item.id,
      pick.text,
      motion.toFixed(1),
      ((100 * resized.w) / moved.w).toFixed(1),
      ok ? "PASS" : "FAIL",
    );
    // Account for the player metadata and media requests on every reopen.
    await page.waitForTimeout(Math.max(0, 4100 - (Date.now() - started)));
  }
  const failed = report.filter((r) => !r.ok);
  if (failed.length || !report.length)
    throw Error(
      "Failed depth gestures for " + failed.map((r) => r.n).join(","),
    );
  console.log("Verified gestures", report.length);
}
