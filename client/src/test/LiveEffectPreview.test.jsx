import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LiveEffectPreview from "../components/LiveEffectPreview.jsx";

const observers = [];

vi.mock("@remotion/player", () => ({
  Player: ({ autoPlay, loop, initiallyMuted, inputProps }) => (
    <div
      data-testid="motion-player"
      data-autoplay={String(autoPlay)}
      data-loop={String(loop)}
      data-muted={String(initiallyMuted)}
      data-video-source={String(inputProps.videoSrc)}
      data-font-size={String(inputProps.style.fontSize)}
    >
      {inputProps.captions[0].words[0].text}
    </div>
  ),
}));

vi.mock("@subscript/shared/effects/components", () => ({
  CaptionComposition: () => null,
}));

class MockIntersectionObserver {
  constructor(callback) {
    this.callback = callback;
    observers.push(this);
  }

  observe() {}

  disconnect() {}

  setVisible(isIntersecting) {
    this.callback([{ isIntersecting }]);
  }
}

describe("live effect card previews", () => {
  beforeEach(() => {
    observers.length = 0;
    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("loops only while the card is visible", () => {
    render(
      <LiveEffectPreview
        captions={[{ words: [{ text: "Hello" }] }]}
        style={{ presetId: "slam", fontSize: 32 }}
        placeholderText="Hello"
        className="preview"
      />
    );

    expect(screen.queryByTestId("motion-player")).not.toBeInTheDocument();

    act(() => observers[0].setVisible(true));
    expect(screen.getByTestId("motion-player")).toHaveAttribute("data-autoplay", "true");
    expect(screen.getByTestId("motion-player")).toHaveAttribute("data-loop", "true");
    expect(screen.getByTestId("motion-player")).toHaveAttribute("data-muted", "true");
    expect(screen.getByTestId("motion-player")).toHaveAttribute("data-video-source", "null");
    expect(screen.getByTestId("motion-player")).toHaveAttribute("data-font-size", "52");

    act(() => observers[0].setVisible(false));
    expect(screen.queryByTestId("motion-player")).not.toBeInTheDocument();
    expect(screen.getByText("Hello")).toBeInTheDocument();
  });

  it("keeps unavailable effects as honest static previews", () => {
    render(
      <LiveEffectPreview
        captions={[{ words: [{ text: "Hello" }] }]}
        style={{ presetId: "behind-speaker-giant" }}
        placeholderText="Hello"
        label="Behind Speaker Giant"
        className="preview"
        available={false}
      />
    );

    act(() => observers[0].setVisible(true));
    expect(screen.queryByTestId("motion-player")).not.toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Behind Speaker Giant animated preview: Hello" })).toBeInTheDocument();
  });
});
