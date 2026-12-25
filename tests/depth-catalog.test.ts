import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { templates } from "../packages/templates";
import { references } from "../packages/templates/references";
import { chooseTemplate } from "../packages/composition/depth";
import { CaptionLayer } from "../packages/composition/Scene";
import { cues } from "../packages/composition/timeline";

const depth = templates.filter((t) => t.depthEffect.enabled);
const words = "Walked into this room today as Raghav spoke"
  .split(" ")
  .map((text, i) => ({
    id: "w" + i,
    text,
    startMs: i * 300,
    endMs: (i + 1) * 300,
  }));

test("every depth shelf selects a masked layout, including spatial and behind-person entries", () => {
  const group: Record<string, number> = {};
  for (const t of templates) {
    if (["Spatial", "Behind the Person", "Depth"].includes(t.category))
      expect(t.depthEffect.enabled, t.id).toBe(true);
    if (!t.depthEffect.enabled) continue;
    const source = references.get(t.id)?.source ?? "Studio";
    group[source] = (group[source] ?? 0) + 1;
    const original = { template: templates[0], words, protectWords: true };
    const withMask = chooseTemplate(original, t, true);
    expect(withMask.depth, t.id).toBe(true);
    expect(chooseTemplate(original, t, false).depth, t.id).toBe(false);
    expect(withMask.overlays, t.id).toBeUndefined();
    expect(withMask.protectWords, t.id).toBe(true);
  }
  expect(group).toEqual({
    Moonshot: 42,
    Whitestair: 5,
    Captions: 3,
    Studio: 15,
    Reel: 2,
  });
});

test("each protected design uses the back plane once per featured word, including after re-grouping", () => {
  const original = chooseTemplate(
    { template: templates[0], words },
    templates.find((t) => t.id === "orbital")!,
    true,
  );
  for (const template of depth) {
    const doc = chooseTemplate(original, template, true);
    const groups = cues(doc.words, template);
    for (const cue of groups) {
      const render = (plane: "behind" | "front") => {
        const html = renderToStaticMarkup(
          createElement(CaptionLayer, {
            plane,
            template,
            groups,
            ms: cue.end - 1,
            protectWords: true,
            width: 1080,
            height: 1920,
          }),
        );
        return [...html.matchAll(/data-word="([^"]+)"/g)].map((m) => m[1]);
      };
      const rear = render("behind"),
        front = render("front");
      expect(rear.length, template.id).toBeGreaterThan(0);
      expect(new Set([...front, ...rear]).size, template.id).toBe(
        front.length + rear.length,
      );
      expect(render("behind"), template.id).toEqual(rear);
    }
  }
});

test("a saved split layout still puts a newly chosen headline behind the speaker without editing the transcript", () => {
  const template = templates.find((t) => t.id === "whitestair-estate-2")!;
  const groups = cues(words, template);
  const html = renderToStaticMarkup(
    createElement(CaptionLayer, {
      plane: "behind",
      template,
      groups,
      ms: 500,
      protectWords: true,
      width: 1080,
      height: 1920,
    }),
  );
  expect(html).toContain('data-word="w0"');
  expect(words[0]).not.toHaveProperty("mixStyle");
});
