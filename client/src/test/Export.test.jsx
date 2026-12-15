import { describe, expect, it, vi, beforeEach, afterEach } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import ExportScreen from "../pages/Export.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
}));

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("@remotion/player", () => ({
  Player: ({ inputProps }) => (
    <div data-testid="remotion-player" data-video={inputProps?.videoSrc || ""} />
  ),
}));
vi.mock("@remotion/lottie", () => ({ Lottie: () => null }));

const PROJECT = {
  project: { id: "p1", title: "Launch teaser", durationMs: 20000, templateId: "editorial", editorVersion: 0 },
  video: { url: "https://files.test/video.mp4", durationMs: 20000 },
  style: { aspectRatio: "portrait", templateId: "editorial" },
  transcript: {
    captions: [
      {
        id: "c1",
        words: [
          { id: "w1", text: "Hello", startMs: 0, endMs: 500 },
          { id: "w2", text: "world", startMs: 500, endMs: 1000 },
        ],
      },
    ],
  },
};

function renderExport() {
  return render(
    <MemoryRouter initialEntries={["/app/projects/p1/export"]}>
      <Routes>
        <Route path="/app/projects/:projectId/export" element={<ExportScreen />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Export screen", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    apiMocks.put.mockResolvedValue({ version: 1 });
    apiMocks.get.mockImplementation(async (path) => {
      if (path === "/api/projects/p1") return PROJECT;
      if (path === "/api/projects/p1/exports") return { items: [] };
      return {};
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the real project title and caption word count", async () => {
    renderExport();
    expect(await screen.findByText("Launch teaser")).toBeInTheDocument();
    expect(screen.getByText(/Estimated .+ · 00:20/)).toBeInTheDocument();  });

  it("disables export when the project has no captions", async () => {
    apiMocks.get.mockImplementation(async (path) => {
      if (path === "/api/projects/p1") {
        return { ...PROJECT, transcript: { captions: [] } };
      }
      if (path === "/api/projects/p1/exports") return { items: [] };
      return {};
    });
    renderExport();
    await waitFor(() => expect(screen.getByRole("button", { name: /export now/i })).toBeDisabled());
  });

  it("creates the export on the server and polls it to completion", async () => {
    const user = userEvent.setup();
    const readyItem = {
      id: "e1",
      status: "ready",
      progress: 100,
      format: "mp4",
      resolution: "1080p",
      quality: "standard",
      sizeBytes: 2 * 1024 * 1024,
    };
    apiMocks.post.mockResolvedValue({
      export: { id: "e1", status: "queued", format: "mp4" },
    });
    apiMocks.get.mockImplementation(async (path) => {
      if (path === "/api/projects/p1") return PROJECT;
      if (path === "/api/projects/p1/exports") return { items: [readyItem] };
      if (path === "/api/projects/p1/exports/e1") return readyItem;
      return {};
    });

    renderExport();
    await user.click(await screen.findByRole("button", { name: /export now/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith("/api/projects/p1/exports", {
        format: "mp4",
        resolution: "1080p",
        quality: "standard",
        fps: 30,
      })
    );
    expect(await screen.findByText("MP4 ready")).toBeInTheDocument();
  });

  it("reports a render failure from the server", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({
      export: { id: "e2", status: "failed", error: { message: "Chrome crashed." } },
    });

    renderExport();
    await user.click(await screen.findByRole("button", { name: /export now/i }));
    expect(await screen.findByText("Chrome crashed.")).toBeInTheDocument();
  });

  it("downloads through a signed URL returned by the API", async () => {
    const user = userEvent.setup();
    const openSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    apiMocks.get.mockImplementation(async (path) => {
      if (path === "/api/projects/p1") return PROJECT;
      if (path === "/api/projects/p1/exports") {
        return {
          items: [
            {
              id: "e3",
              status: "ready",
              format: "mp4",
              resolution: "1080p",
              quality: "standard",
              sizeBytes: 2 * 1024 * 1024,
            },
          ],
        };
      }
      if (path === "/api/projects/p1/exports/e3/download") {
        return { url: "https://files.test/signed/export.mp4?sig=abc" };
      }
      return {};
    });

    renderExport();
    await user.click(await screen.findByRole("button", { name: "Download export" }));

    await waitFor(() =>
      expect(apiMocks.get).toHaveBeenCalledWith("/api/projects/p1/exports/e3/download")
    );
    expect(openSpy).toHaveBeenCalledWith(
      "https://files.test/signed/export.mp4?sig=abc",
      "_blank",
      "noopener"
    );
  });

  it("blocks the transparent overlay when the style needs the source video", async () => {
    apiMocks.get.mockImplementation(async (path) => {
      if (path === "/api/projects/p1") {
        return {
          ...PROJECT,
          style: { ...PROJECT.style, presetId: "slam" },
        };
      }
      if (path === "/api/projects/p1/exports") return { items: [] };
      return {};
    });

    renderExport();
    const overlayButton = await screen.findByRole("button", { name: /transparent overlay/i });
    await waitFor(() => expect(overlayButton).toBeDisabled());
    expect(
      screen.getByText(/Transparent overlay is unavailable because the selected caption effect/)
    ).toBeInTheDocument();
  });

  it("persists the selected export background before starting a render", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({ export: { id: "e4", status: "queued", format: "mp4" } });
    apiMocks.get.mockImplementation(async (path) => {
      if (path === "/api/projects/p1") return PROJECT;
      if (path === "/api/projects/p1/exports") return { items: [] };
      if (path === "/api/projects/p1/exports/e4") return { id: "e4", status: "processing", progress: 10 };
      return {};
    });

    renderExport();
    await user.selectOptions(await screen.findByRole("combobox", { name: "Video background" }), "green");
    await waitFor(() => expect(apiMocks.put).toHaveBeenCalledWith(
      "/api/projects/p1/editor",
      expect.objectContaining({
        style: expect.objectContaining({ canvasBackground: "green" }),
        version: 0,
      })
    ));
    await user.selectOptions(screen.getByLabelText("Frame rate"), "60");
    await user.click(screen.getByRole("button", { name: /export now/i }));
    await waitFor(() => expect(apiMocks.post).toHaveBeenCalledWith(
      "/api/projects/p1/exports",
      expect.objectContaining({ fps: 60 })
    ));
  });
});
