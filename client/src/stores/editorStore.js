import { create } from "zustand";

const EMPTY_STATE = {
  captions: [],
  style: null,
  overlays: [],
  layoutRanges: [],
  activeCaptionId: null,
  activeWordId: null,
  selectedCaptionIds: [],
  selectedWordIds: [],
  rangeAnchorWordId: null,
  scope: "all",
  timelineTool: "pointer",
  saveState: "saved",
  past: [],
  future: [],
};

function snapshot(state) {
  return {
    captions: state.captions,
    style: state.style,
    overlays: state.overlays,
    layoutRanges: state.layoutRanges,
  };
}

export function editorReducer(state, action) {
  switch (action.type) {
    case "hydrate":
      return { ...EMPTY_STATE, ...action.value };
    case "set":
      return { ...state, [action.key]: action.value };
    case "record":
      return {
        ...state,
        past: [...state.past.slice(-49), action.value],
        future: [],
      };
    case "undo": {
      if (!state.past.length) return state;
      const previous = state.past[state.past.length - 1];
      return {
        ...state,
        ...previous,
        past: state.past.slice(0, -1),
        future: [action.value, ...state.future].slice(0, 50),
      };
    }
    case "redo": {
      if (!state.future.length) return state;
      const next = state.future[0];
      return {
        ...state,
        ...next,
        future: state.future.slice(1),
        past: [...state.past.slice(-49), action.value],
      };
    }
    default:
      return state;
  }
}

export function createEditorStore(initialState = {}) {
  return create((set) => ({
    ...EMPTY_STATE,
    ...initialState,
    dispatch: (action) => set((state) => editorReducer(state, action)),
    setField: (key, value) => set((state) => ({
      [key]: typeof value === "function" ? value(state[key]) : value,
    })),
    recordHistory: () => set((state) => editorReducer(state, {
      type: "record",
      value: snapshot(state),
    })),
    undo: () => set((state) => editorReducer(state, {
      type: "undo",
      value: snapshot(state),
    })),
    redo: () => set((state) => editorReducer(state, {
      type: "redo",
      value: snapshot(state),
    })),
    reset: (value = {}) => set((state) => ({ ...state, ...EMPTY_STATE, ...value })),
  }));
}

export const useEditorStore = createEditorStore();
