import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CAPTION_TEMPLATES } from "@subscript/shared/templates";
import { LiveDemoSection } from "../components/LiveDemoSection.jsx";

vi.mock("../components/LiveEffectPreview.jsx", () => ({
  default: ({ label }) => <div>{label}</div>,
}));
vi.mock("@remotion/player", () => ({ Player: () => null }));
vi.mock("remotion", () => ({
  AbsoluteFill: () => null,
  OffthreadVideo: () => null,
}));
vi.mock("@subscript/shared/effects/components", () => ({
  CaptionComposition: () => null,
}));

describe("homepage caption template examples", () => {
  it("shows imported templates as selectable live-demo examples", () => {
    render(<LiveDemoSection onOpenAllTemplates={() => {}} />);
    const importedTemplates = CAPTION_TEMPLATES.filter((template) => template.renderer !== "native");
    const options = screen.getAllByRole("option");
    const visibleNames = options.map((option) =>
      [...option.querySelectorAll("span")].map((span) => span.textContent).find(Boolean)
    );

    for (const template of importedTemplates) {
      expect(visibleNames).toContain(template.name);
    }

    const karaokeExample = options.find((option) => option.textContent.includes("Karaoke 3"));
    expect(karaokeExample).toHaveAttribute("aria-selected", "false");
  });
});
