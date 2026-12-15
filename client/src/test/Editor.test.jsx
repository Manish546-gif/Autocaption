import { describe, expect, it, vi, beforeEach } from "vitest";
import { render, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import Editor from "../pages/Editor.jsx";

const apiMocks = vi.hoisted(() => ({
  get: vi.fn(),
  post: vi.fn(),
  patch: vi.fn(),
  put: vi.fn(),
  delete: vi.fn(),
}));

const navigateMock = vi.hoisted(() => vi.fn());

vi.mock("../lib/api.js", () => ({ api: apiMocks }));
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, useNavigate: () => navigateMock };
});
vi.mock("@remotion/player", () => ({
  Player: () => <div data-testid="remotion-player" />,
}));
vi.mock("@remotion/lottie", () => ({ Lottie: () => null }));

const PROJECT = {
  project: { id: "p1", title: "Launch teaser", clientId: "c1", templateId: "editorial", editorVersion: 0 },
  video: { url: "https://files.test/video.mp4", durationMs: 20000 },
  style: { aspectRatio: "portrait", templateId: "editorial" },
  transcript: {
    provider: "assemblyai",
    version: 1,
    captions: [
      {
        id: "c1",
        words: [
          { id: "w1", text: "Hello", startMs: 0, endMs: 500, confidence: 0.94 },
          { id: "w2", text: "world", startMs: 500, endMs: 1000, confidence: 0.88 },
        ],
      },
    ],
  },
};

function renderEditor() {
  return render(
    <MemoryRouter initialEntries={["/app/projects/p1/edit"]}>
      <Routes>
        <Route path="/app/projects/:projectId/edit" element={<Editor />} />
      </Routes>
    </MemoryRouter>
  );
}

describe("Editor", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    apiMocks.put.mockResolvedValue({ version: 2 });
    apiMocks.get.mockImplementation(async (path) => {
      if (path === "/api/projects/p1") return PROJECT;
      if (path === "/api/styles") {
        return {
          items: [
            {
              id: "s1",
              name: "Lower thirds",
              templateId: "editorial",
              isBrandStyle: true,
              clientId: "c1",
              settings: { fontSize: 48 },
            },
          ],
        };
      }
      if (path === "/api/clients") {
        return { items: [{ id: "c1", name: "Dharma Productions" }] };
      }
      return { items: [] };
    });
  });

  it("renders the transcript words returned by the API", async () => {
    renderEditor();
    expect((await screen.findAllByText("Hello")).length).toBeGreaterThan(0);
    expect((await screen.findAllByText("world")).length).toBeGreaterThan(0);
  });

  it("toggles highlighted words and autosaves the word emphasis", async () => {
    const user = userEvent.setup();
    renderEditor();
    await screen.findAllByText("Hello");
    const highlight = await screen.findByRole("checkbox", { name: "Hello" });
    await user.click(highlight);

    await waitFor(() => {
      expect(apiMocks.put).toHaveBeenCalledWith(
        "/api/projects/p1/editor",
        expect.objectContaining({
          captions: expect.arrayContaining([
            expect.objectContaining({
              words: expect.arrayContaining([
                expect.objectContaining({ id: "w1", emphasis: true }),
              ]),
            }),
          ]),
          style: expect.objectContaining({ templateId: "editorial" }),
          version: 0,
        })
      );
    }, { timeout: 3000 });
  });

  it("opens inline word editing when a transcript word is clicked a second time", async () => {
    const user = userEvent.setup();
    const { container } = renderEditor();
    await waitFor(() => expect(container.querySelector(".transcript-item .word-chip")).not.toBeNull());

    await user.click(container.querySelector(".transcript-item .word-chip"));
    if (!container.querySelector("input.word-input")) {
      await user.click(container.querySelector(".transcript-item .word-chip"));
    }
    const input = await screen.findByDisplayValue("Hello");
    await user.clear(input);
    await user.type(input, "Hi");
    await user.keyboard("{Enter}");

    await waitFor(() => {
      expect(apiMocks.put).toHaveBeenCalledWith(
        "/api/projects/p1/editor",
        expect.objectContaining({
          captions: expect.arrayContaining([
            expect.objectContaining({
              words: expect.arrayContaining([
                expect.objectContaining({ id: "w1", text: "Hi", edited: true }),
              ]),
            }),
          ]),
        })
      );
    }, { timeout: 3000 });
  });

  it("applies an imported caption template with one click", async () => {
    const user = userEvent.setup();
    renderEditor();
    await user.click(await screen.findByRole("tab", { name: "Templates" }));
    const templateCard = (await screen.findByText("Karaoke 3")).closest("article");
    await user.click(within(templateCard).getByRole("button", { name: "Apply" }));

    await waitFor(() => {
      expect(apiMocks.put).toHaveBeenCalledWith(
        "/api/projects/p1/editor",
        expect.objectContaining({
          style: expect.objectContaining({
            templateId: "themes-karaoke",
            renderer: "remotion-captions-themes",
          }),
          version: 0,
        })
      );
    });
  });

  it("finds and applies a scraped WhiteStair theme in one click", async () => {
    const user = userEvent.setup();
    renderEditor();
    await user.click(await screen.findByRole("tab", { name: "Templates" }));
    await user.selectOptions(await screen.findByRole("combobox", { name: "Template category" }), "WhiteStair");
    const search = screen.getByPlaceholderText("Search styles and effects");
    await user.type(search, "Red Wipe");
    const card = (await screen.findByText("Red Wipe")).closest("article");
    await user.click(within(card).getByRole("button", { name: "Apply" }));

    await waitFor(() => {
      expect(apiMocks.put).toHaveBeenCalledWith(
        "/api/projects/p1/editor",
        expect.objectContaining({
          style: expect.objectContaining({
            templateId: "whitestair-red-wipe",
            effectId: "karaoke",
            whitestairTheme: expect.objectContaining({ redWipe: true }),
          }),
        })
      );
    });
  });

  it("shows a curated template shelf while keeping every WhiteStair template browsable", async () => {
    const user = userEvent.setup();
    const { container } = renderEditor();
    await user.click(await screen.findByRole("tab", { name: "Templates" }));
    await waitFor(() => expect(container.querySelectorAll(".editor-template-card")).toHaveLength(9));
    await user.selectOptions(await screen.findByRole("combobox", { name: "Template category" }), "WhiteStair");
    await waitFor(() => expect(container.querySelectorAll(".editor-template-card")).toHaveLength(73));
  });

  it("shows featured effects first and expands the full library on request", async () => {
    const user = userEvent.setup();
    const { container } = renderEditor();
    await user.click(await screen.findByRole("tab", { name: "Effects" }));
    await waitFor(() => expect(container.querySelectorAll(".editor-effect-card")).toHaveLength(8));
    await user.click(screen.getByRole("button", { name: "Browse all 35 effects" }));
    await waitFor(() => expect(container.querySelectorAll(".editor-effect-card")).toHaveLength(35));
  });

  it("expands the actual timeline scroll width when zooming in", async () => {
    const user = userEvent.setup();
    const { container } = renderEditor();
    await screen.findAllByText("Hello");
    const viewport = container.querySelector(".timeline-scroll");
    Object.defineProperty(viewport, "clientWidth", { configurable: true, value: 600 });
    window.dispatchEvent(new Event("resize"));
    const track = container.querySelector(".timeline-track");
    await waitFor(() => expect(track.style.width).toBe("600px"));

    await user.click(screen.getByRole("button", { name: "Zoom in" }));
    await waitFor(() => expect(track.style.width).toBe("750px"));
    await user.click(screen.getByRole("button", { name: "Zoom out" }));
    await waitFor(() => expect(track.style.width).toBe("600px"));
  });

  it("applies a template to a selected word range and exposes transition controls", async () => {
    const user = userEvent.setup();
    renderEditor();
    expect((await screen.findAllByText("Hello")).length).toBeGreaterThan(0);
    await user.click(screen.getByRole("button", { name: "Select range" }));
    await user.click(screen.getByRole("button", { name: /Word Hello/ }));
    await user.click(screen.getByRole("tab", { name: "Templates" }));
    const templateCard = (await screen.findByText("Karaoke 3")).closest("article");
    await user.click(within(templateCard).getByRole("button", { name: "Apply" }));

    await waitFor(() => {
      expect(apiMocks.put).toHaveBeenCalledWith(
        "/api/projects/p1/editor",
        expect.objectContaining({
          style: expect.objectContaining({ templateId: "editorial" }),
          captions: expect.arrayContaining([
            expect.objectContaining({ templateId: "themes-karaoke" }),
          ]),
        })
      );
    }, { timeout: 3000 });
    await user.click(screen.getByRole("tab", { name: "Transitions" }));
    expect(await screen.findByText(/four distinct caption entrances/i)).toBeInTheDocument();
    expect(screen.getByText("Wipe")).toBeInTheDocument();
  });

  it("applies a template directly to individually multi-selected words", async () => {
    const user = userEvent.setup();
    renderEditor();
    await screen.findAllByText("Hello");
    await user.click(screen.getByRole("button", { name: "Multi-select" }));
    await user.click(screen.getByRole("button", { name: /Word Hello at/ }));
    await user.click(screen.getByRole("button", { name: /Word world at/ }));
    await user.click(screen.getByRole("tab", { name: "Templates" }));
    const templateCard = (await screen.findByText("Karaoke 3")).closest("article");
    await user.click(within(templateCard).getByRole("button", { name: "Apply" }));

    await waitFor(() => {
      expect(apiMocks.put).toHaveBeenCalledWith(
        "/api/projects/p1/editor",
        expect.objectContaining({
          style: expect.objectContaining({ templateId: "editorial" }),
          captions: expect.arrayContaining([
            expect.objectContaining({
              words: expect.arrayContaining([
                expect.objectContaining({ id: "w1", templateId: "themes-karaoke" }),
                expect.objectContaining({ id: "w2", templateId: "themes-karaoke" }),
              ]),
            }),
          ]),
        })
      );
    }, { timeout: 3000 });
  });

  it("saves a brand style with the project client attached", async () => {
    const user = userEvent.setup();
    apiMocks.post.mockResolvedValue({
      style: { id: "s2", name: "Studio captions", templateId: "editorial", clientId: "c1" },
    });

    renderEditor();
    await user.click(await screen.findByRole("tab", { name: "Brand" }));

    const nameInput = await screen.findByPlaceholderText("e.g. Studio captions");
    await user.type(nameInput, "Studio captions");
    await user.click(screen.getByRole("button", { name: /save brand style/i }));

    await waitFor(() =>
      expect(apiMocks.post).toHaveBeenCalledWith(
        "/api/styles",
        expect.objectContaining({
          name: "Studio captions",
          clientId: "c1",
          isBrandStyle: true,
        })
      )
    );
  });

  it("updates an existing brand style through the PATCH endpoint", async () => {
    const user = userEvent.setup();
    apiMocks.patch.mockResolvedValue({
      style: { id: "s1", name: "Renamed", templateId: "editorial", clientId: "c1" },
    });

    renderEditor();
    await user.click(await screen.findByRole("tab", { name: "Brand" }));
    await user.click(await screen.findByRole("button", { name: "Edit" }));

    const nameInput = await screen.findByPlaceholderText("e.g. Studio captions");
    await user.clear(nameInput);
    await user.type(nameInput, "Renamed");
    await user.click(screen.getByRole("button", { name: /update brand style/i }));

    await waitFor(() =>
      expect(apiMocks.patch).toHaveBeenCalledWith(
        "/api/styles/s1",
        expect.objectContaining({ name: "Renamed", clientId: "c1" })
      )
    );
  });

  it("deletes a saved brand style", async () => {
    const user = userEvent.setup();
    apiMocks.delete.mockResolvedValue({ ok: true });

    renderEditor();
    await user.click(await screen.findByRole("tab", { name: "Brand" }));
    await user.click(await screen.findByRole("button", { name: "Delete" }));

    await waitFor(() => expect(apiMocks.delete).toHaveBeenCalledWith("/api/styles/s1"));
    expect(await screen.findByText('"Lower thirds" deleted.')).toBeInTheDocument();
  });
});
