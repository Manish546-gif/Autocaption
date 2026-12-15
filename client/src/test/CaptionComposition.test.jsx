import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("remotion", async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useCurrentFrame: () => 0,
    useVideoConfig: () => ({ fps: 30, width: 1080, height: 1920, durationInFrames: 150 }),
    OffthreadVideo: ({ src }) => <video data-testid="offthread-video" src={src} />,
    delayRender: () => 1,
    continueRender: () => {},
  };
});

vi.mock("@remotion/lottie", () => ({ Lottie: () => null }));
vi.mock("remotion-captions-kit", () => ({
  Captions: ({ words, preset }) => (
    <div data-testid="captions-kit" data-preset={preset}>
      {words.map((word) => word.word).join(" ")}
    </div>
  ),
}));
vi.mock("remotion-captions-themes", () => ({
  CaptionTheme: ({ data, theme }) => (
    <div data-testid="captions-theme" data-theme={theme}>
      {data.lines.flatMap((line) => line.words).map((word) => word.text).join(" ")}
    </div>
  ),
}));

const { default: CaptionComposition } = await import("@subscript/shared/effects/components");

function isOpaque(el) {
  const bg = window.getComputedStyle(el).backgroundColor;
  const match = /^rgba?\(([^)]+)\)$/.exec(bg);
  if (!match) return false;
  const parts = match[1].split(",").map((part) => part.trim());
  const alpha = parts.length > 3 ? Number(parts[3]) : 1;
  if (!(alpha >= 0.95)) return false;
  return !(parts[0] === "0" && parts[1] === "0" && parts[2] === "0");
}

/** Elements that are painted after (and therefore on top of) the video. */
function layersAbove(node) {
  const above = [];
  let current = node;
  while (current && current.parentElement) {
    const parent = current.parentElement;
    const siblings = [...parent.children];
    const index = siblings.indexOf(current);
    for (const sibling of siblings.slice(index + 1)) {
      if (isOpaque(sibling)) above.push(sibling);
    }
    current = parent;
  }
  return above;
}

describe("CaptionComposition video layer", () => {
  it("never covers the source video with an opaque layer when no caption is active", () => {
    render(
      <CaptionComposition
        captions={[]}
        style={{ templateId: "vivid" }}
        videoSrc="/api/files/example.mp4"
        durationMs={5000}
      />
    );

    const video = screen.getByTestId("offthread-video");
    expect(video).toBeInTheDocument();
    expect(layersAbove(video)).toEqual([]);
  });

  it("keeps the video visible when captions are between words", () => {
    render(
      <CaptionComposition
        captions={[
          {
            id: "c1",
            startMs: 2000,
            endMs: 3000,
            text: "Hello world",
            words: [
              { id: "w1", text: "Hello", startMs: 2000, endMs: 2400, confidence: 0.95 },
              { id: "w2", text: "world", startMs: 2400, endMs: 3000, confidence: 0.95 },
            ],
          },
        ]}
        style={{ templateId: "vivid" }}
        videoSrc="/api/files/example.mp4"
        durationMs={5000}
      />
    );

    const video = screen.getByTestId("offthread-video");
    expect(layersAbove(video)).toEqual([]);
  });

  it("renders a captions-kit template with the package word format", () => {
    render(
      <CaptionComposition
        captions={[{
          id: "c1",
          startMs: 0,
          endMs: 1000,
          words: [
            { id: "w1", text: "Hello", startMs: 0, endMs: 500 },
            { id: "w2", text: "world", startMs: 500, endMs: 1000 },
          ],
        }]}
        style={{ templateId: "kit-pop-highlight" }}
      />
    );

    expect(screen.getByTestId("captions-kit")).toHaveAttribute("data-preset", "PopHighlight");
    expect(screen.getByTestId("captions-kit")).toHaveTextContent("Hello world");
  });

  it("renders a captions-themes template with the package line format", () => {
    render(
      <CaptionComposition
        captions={[{
          id: "c1",
          startMs: 0,
          endMs: 1000,
          words: [
            { id: "w1", text: "Hello", startMs: 0, endMs: 500 },
            { id: "w2", text: "world", startMs: 500, endMs: 1000 },
          ],
        }]}
        style={{ templateId: "themes-karaoke" }}
      />
    );

    expect(screen.getByTestId("captions-theme")).toHaveAttribute("data-theme", "karaoke");
    expect(screen.getByTestId("captions-theme")).toHaveTextContent("Hello world");
  });

  it("uses a caption's own imported template instead of the project template", () => {
    render(
      <CaptionComposition
        captions={[{
          id: "c1",
          templateId: "themes-karaoke",
          startMs: 0,
          endMs: 1000,
          words: [{ id: "w1", text: "Hello", startMs: 0, endMs: 1000 }],
        }]}
        style={{ templateId: "editorial" }}
      />
    );

    expect(screen.getByTestId("captions-theme")).toHaveAttribute("data-theme", "karaoke");
    expect(screen.queryByTestId("captions-kit")).not.toBeInTheDocument();
  });

  it("hides caption groups assigned the No Caption utility template", () => {
    render(
      <CaptionComposition
        captions={[{
          id: "c1",
          templateId: "no-caption",
          startMs: 0,
          endMs: 1000,
          words: [{ id: "w1", text: "Hidden", startMs: 0, endMs: 1000 }],
        }]}
        style={{ templateId: "editorial" }}
      />
    );

    expect(screen.queryByText("Hidden")).not.toBeInTheDocument();
    expect(screen.queryByTestId("captions-theme")).not.toBeInTheDocument();
    expect(screen.queryByTestId("captions-kit")).not.toBeInTheDocument();
  });

  it("hides WhiteStair catalog entries configured as No Caption", () => {
    render(
      <CaptionComposition
        captions={[{
          id: "c1",
          templateId: "whitestair-no-caption",
          startMs: 0,
          endMs: 1000,
          words: [{ id: "w1", text: "Hidden", startMs: 0, endMs: 1000 }],
        }]}
        style={{ templateId: "editorial" }}
      />
    );

    expect(screen.queryByText("Hidden")).not.toBeInTheDocument();
  });

  it("renders Cut, Fade, Slide and Wipe with distinct transition states", () => {
    const states = ["none", "fade", "slide", "wipe"].map((transition) => {
      const { container, unmount } = render(
        <CaptionComposition
          captions={[{
            id: "c1",
            startMs: 0,
            endMs: 1000,
            words: [{ id: "w1", text: "Hello", startMs: 0, endMs: 1000 }],
          }]}
          style={{ templateId: "editorial", sceneEffects: { transition } }}
        />
      );
      const caption = container.querySelector('[data-caption-id="c1"]');
      const state = `${caption.style.opacity}|${caption.style.transform}|${caption.style.clipPath}`;
      unmount();
      return state;
    });

    expect(new Set(states).size).toBe(4);
  });

  it("hides only the selected word when a word uses No Caption", () => {
    render(
      <CaptionComposition
        captions={[{
          id: "c1",
          startMs: 0,
          endMs: 1000,
          words: [
            { id: "w1", text: "Visible", startMs: 0, endMs: 500 },
            { id: "w2", text: "Hidden", startMs: 500, endMs: 1000, templateId: "no-caption" },
          ],
        }]}
        style={{ templateId: "editorial" }}
      />
    );

    expect(screen.getByText("Visible")).toBeInTheDocument();
    expect(screen.queryByText("Hidden")).not.toBeInTheDocument();
  });

  it("selects a word on preview double-click and delegates its transform gesture", () => {
    const onWordDoubleClick = vi.fn();
    const onPointerDown = vi.fn();
    const caption = {
      id: "c1",
      startMs: 0,
      endMs: 1000,
      words: [{ id: "w1", text: "Hello", startMs: 0, endMs: 1000 }],
    };
    render(
      <CaptionComposition
        captions={[caption]}
        style={{ templateId: "editorial" }}
        editorControls={{
          selectedWordId: "w1",
          onWordDoubleClick,
          onPointerDown,
        }}
      />
    );

    const word = document.querySelector('[data-word-id="w1"]');
    fireEvent.doubleClick(word);
    fireEvent.pointerDown(word, { button: 0, pointerId: 1, clientX: 10, clientY: 10 });
    expect(onWordDoubleClick).toHaveBeenCalledWith(caption, caption.words[0]);
    expect(onPointerDown).toHaveBeenCalledWith(expect.anything(), caption, "move", "w1");
  });

  it("renders persistent text and emoji overlays only inside their timeline range", () => {
    render(
      <CaptionComposition
        captions={[]}
        style={{ templateId: "editorial" }}
        overlays={[
          { id: "text-1", type: "text", text: "Overlay title", startMs: 0, endMs: 1000, x: 50, y: 30, scale: 1, rotation: 0, transition: "none", style: { textColor: "#FFFFFF" } },
          { id: "emoji-1", type: "emoji", emoji: "✨", startMs: 1000, endMs: 1500, x: 50, y: 50, scale: 1, rotation: 0, transition: "none", style: {} },
        ]}
      />
    );

    expect(document.querySelector('[data-overlay-id="text-1"]')).toHaveTextContent("Overlay title");
    expect(document.querySelector('[data-overlay-id="emoji-1"]')).not.toBeInTheDocument();
  });

  it("applies line overrides and a selected dynamic layout in the shared renderer", () => {
    const caption = {
      id: "dynamic-caption",
      templateId: "dynamic-wordflow",
      startMs: 0,
      endMs: 1000,
      lineOverrides: { "0": { fontSize: 70, textColor: "#00FF00", activeTextColor: "#00FF00" } },
      words: [
        { id: "w1", text: "One", startMs: 0, endMs: 250 },
        { id: "w2", text: "Two", startMs: 250, endMs: 500 },
        { id: "w3", text: "Three", startMs: 500, endMs: 750 },
      ],
    };
    render(
      <CaptionComposition
        captions={[caption]}
        style={{ templateId: "dynamic-wordflow" }}
        layoutRanges={[{ id: "range-1", startMs: 0, endMs: 1000, layoutId: "focus" }]}
      />
    );

    expect(document.querySelector(".caption-line")).toHaveStyle({ fontSize: "70px" });
    expect(document.querySelector('[data-word-id="w1"] > span')).toHaveStyle({ color: "rgb(0, 255, 0)" });
    expect(screen.getByText("One")).toBeInTheDocument();
    expect(screen.queryByText("Two")).not.toBeInTheDocument();
  });
});
