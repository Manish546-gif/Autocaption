import { describe, expect, it } from "vitest";
import { createEditorStore, editorReducer } from "../stores/editorStore.js";

describe("editor store history", () => {
  it("undoes and redoes captions and style as one snapshot", () => {
    const store = createEditorStore({
      captions: [{ id: "c1", words: [{ id: "w1", text: "Hello" }] }],
      style: { templateId: "editorial", fontSize: 48 },
      overlays: [{ id: "o1", text: "Old" }],
      layoutRanges: [{ id: "l1", layoutId: "grouped" }],
    });
    const before = store.getState();
    store.getState().recordHistory();
    store.getState().setField("captions", [{ id: "c1", words: [{ id: "w1", text: "Hi" }] }]);
    store.getState().setField("style", { templateId: "kinetic", fontSize: 72 });
    store.getState().setField("overlays", [{ id: "o1", text: "New" }]);
    store.getState().setField("layoutRanges", [{ id: "l1", layoutId: "single" }]);

    store.getState().undo();
    expect(store.getState().captions[0].words[0].text).toBe("Hello");
    expect(store.getState().style).toEqual(before.style);
    expect(store.getState().overlays).toEqual(before.overlays);
    expect(store.getState().layoutRanges).toEqual(before.layoutRanges);

    store.getState().redo();
    expect(store.getState().captions[0].words[0].text).toBe("Hi");
    expect(store.getState().style.templateId).toBe("kinetic");
    expect(store.getState().overlays[0].text).toBe("New");
    expect(store.getState().layoutRanges[0].layoutId).toBe("single");
  });

  it("keeps history bounded and clears redo after a new edit", () => {
    let state = { captions: [], style: null, past: [], future: [] };
    for (let index = 0; index < 55; index += 1) {
      state = editorReducer(state, { type: "record", value: { captions: [index], style: null } });
    }
    expect(state.past).toHaveLength(50);
    state = editorReducer({ ...state, future: [{ captions: ["redo"], style: null }] }, {
      type: "record",
      value: { captions: [], style: null },
    });
    expect(state.future).toEqual([]);
  });
});
