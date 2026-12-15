import { test, expect } from "@playwright/test";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const VIDEO_PATH = path.resolve(__dirname, "fixtures", "speech-sample.mp4");

test("happy path: signup → upload → transcribe → edit → share → export → review", async ({ page, context, browserName }) => {
  test.skip(browserName !== "chromium", "Remotion preview requires Chromium");
  test.setTimeout(300000);

  // ── 1. Sign up (unique email each run) ──
  await page.goto("/signup");
  await expect(page.getByRole("heading", { name: /Create your studio/ })).toBeVisible();
  const email = `e2e-${Date.now()}@example.com`;
  await page.getByPlaceholder("Arjun Malhotra").fill("E2E Tester");
  await page.getByPlaceholder("you@studio.com").fill(email);
  await page.getByPlaceholder("At least 8 characters").fill("StrongPass123!");
  await page.locator('input[type="checkbox"]').check();
  await page.getByRole("button", { name: /Create account/ }).click();
  await expect(page).toHaveURL("/app");

  // ── 2. Dashboard → New caption ──
  await expect(page.getByRole("heading", { name: /Your studio/ })).toBeVisible();
  await page.getByRole("link", { name: "New caption" }).click();
  await expect(page).toHaveURL("/app/new");

  // ── 3. Upload a real video ──
  // Clicking the dropzone opens the native file chooser; Playwright intercepts it.
  const [fileChooser] = await Promise.all([
    page.waitForEvent("filechooser"),
    page.getByText("or click to choose a file").click(),
  ]);
  await fileChooser.setFiles(VIDEO_PATH);
  // Upload completes server-side (tus + session) and enables "Create captions".
  await expect(page.getByRole("button", { name: /Create captions/ })).toBeEnabled({ timeout: 90000 });
  await page.getByRole("button", { name: /Create captions/ }).click();

  // ── 4. Processing → editor (mock STT transcribes via worker) ──
  await expect(page.getByRole("heading", { name: /Listening for the details/ })).toBeVisible();
  await page.waitForURL(/\/projects\/.*\/edit/, { timeout: 90000 });

  // ── 5. Editor: real video + transcript preview ──
  await expect(page.locator(".editor-player")).toBeVisible();
  await expect(page.locator("video")).toBeVisible({ timeout: 20000 });
  // The transcript panel is the first tab of the editor's tool rail. It was
  // called "Transcript" and is now "Edit"; accept either so a label change
  // does not silently turn into a false failure.
  await expect(page.getByRole("tab", { name: /^(Edit|Transcript)$/ })).toBeVisible();
  // Seek into the first caption so the Remotion preview renders its timed words.
  // The first word differs between the mock provider and live AssemblyAI, so
  // the clip is selected by position instead of by transcript text.
  await page.locator(".timeline .timeline-clip.captions").first().click();
  await expect(page.locator('[data-word-id]').first()).toBeVisible({ timeout: 15000 });
  const rotateHandle = page.getByRole("button", { name: "Rotate selected caption" });
  await expect(rotateHandle).toBeVisible();
  const transformBlock = page.locator("[data-caption-id]").first();
  const transformBefore = await transformBlock.evaluate((element) => element.style.transform);
  const handleBox = await rotateHandle.boundingBox();
  await page.mouse.move(handleBox.x + handleBox.width / 2, handleBox.y + handleBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(handleBox.x + handleBox.width / 2 + 28, handleBox.y + handleBox.height / 2 + 8);
  await page.mouse.up();
  await expect.poll(() => transformBlock.evaluate((element) => element.style.transform))
    .not.toBe(transformBefore);
  const snapToggle = page.getByRole("button", { name: "Snap to nearby caption edges" });
  await expect(snapToggle).toHaveAttribute("aria-pressed", "true");
  await snapToggle.click();
  await expect(snapToggle).toHaveAttribute("aria-pressed", "false");
  await snapToggle.click();
  await page.getByRole("button", { name: "Copy style" }).click();
  // Scope to the editor toast: the "words on screen" stepper uses <output>,
  // whose implicit ARIA role is also "status".
  const editorToast = page.locator(".editor-toast");
  await expect(editorToast).toContainText("Caption style copied.");
  await page.getByRole("button", { name: "Paste style" }).click();
  await expect(editorToast).toContainText("Caption style pasted to the selected scope.");

  // ── 6. Edit a word in the transcript sidebar and autosave ──
  // The sidebar's visible interaction hint is "click again to edit".
  const firstWord = page.locator(".transcript-item").first().locator(".word-chip").first();
  await firstWord.click();
  await firstWord.click();
  const input = page.locator("input.word-input");
  await expect(input).toBeVisible();
  await input.fill("SUBSCRIPT");
  await input.press("Enter");
  await expect(page.locator('text=All changes saved')).toBeVisible({ timeout: 15000 });

  // Confirm the edit persisted server-side by reloading
  await page.reload();
  await page.waitForURL(/\/projects\/.*\/edit/);
  await expect(page.locator(".transcript-item").first()).toContainText("SUBSCRIPT");

  // ── 7. Share → client review link ──
  await page.getByRole("button", { name: "Share" }).click();
  await expect(page.getByRole("heading", { name: /Review link ready/ })).toBeVisible();
  const shareInput = page.locator(".share-link-row input");
  await expect(shareInput).toBeVisible();
  const reviewUrl = await shareInput.inputValue();
  expect(reviewUrl).toMatch(/\/review\//);

  // ── 8. Client review page ──
  const [reviewPage] = await Promise.all([
    context.waitForEvent("page"),
    page.getByRole("button", { name: /Open review page/ }).click(),
  ]);
  await reviewPage.waitForLoadState("networkidle");
  await expect(reviewPage.getByText("REVIEW")).toBeVisible();
  await expect(reviewPage.locator("video")).toBeVisible({ timeout: 20000 });
  await reviewPage.close();

  // ── 9. Export page loads and export is initiated ──
  const projectId = page.url().match(/\/projects\/([^/]+)\/edit/)?.[1];
  await page.route(`**/api/projects/${projectId}`, async (route) => {
    const response = await route.fetch();
    const projectDetail = await response.json();
    projectDetail.style.presetId = "slam";
    projectDetail.style.effectLayers = [{ type: "video" }];
    await route.fulfill({ response, json: projectDetail });
  });
  await page.getByRole("button", { name: "Export", exact: true }).click();
  await expect(page).toHaveURL(/\/projects\/.*\/export/);
  await expect(page.getByRole("heading", { name: /Export your final/ })).toBeVisible();
  await expect(page.getByRole("button", { name: /Transparent overlay/ })).toBeDisabled();
  await expect(page.locator(".export-format-note")).toContainText(/needs its source video/);
  await page.getByRole("button", { name: /Export now/ }).click();
  // Export is initiated server-side; the button flips to a loading state
  // ("Rendering video"). A short clip can finish before the assertion runs,
  // so accept either the in-progress bar or the finished badge.
  await expect(
    page.locator(".export-progress").or(page.getByText("Ready", { exact: true })).first()
  ).toBeVisible({ timeout: 20000 });
  await expect(page.getByText("Ready", { exact: true })).toBeVisible({ timeout: 120000 });
});
