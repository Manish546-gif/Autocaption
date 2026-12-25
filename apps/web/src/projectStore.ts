import { create } from "zustand";
import { immer } from "zustand/middleware/immer";
import type { CaptionDocument } from "../../../packages/templates";
type RecordState = { doc: CaptionDocument; ids: number[]; selected: number };
type State = RecordState & {
  history: RecordState[];
  future: RecordState[];
  frame: number;
  zoom: number;
  change: (doc: CaptionDocument, ids?: number[]) => void;
  undo: () => void;
  redo: () => void;
  pick: (n: number) => void;
  select: (ids: number[]) => void;
  seek: (frame: number) => void;
  setZoom: (zoom: number) => void;
};
const record = ({ doc, ids, selected }: RecordState) => ({
  doc,
  ids,
  selected,
});
export const projectStore = (doc: CaptionDocument) =>
  create<State>()(
    immer((set, get) => ({
      doc,
      ids: [0],
      selected: 0,
      history: [],
      future: [],
      frame: 0,
      zoom: 118,
      change: (doc, ids) => {
        const current = record(get());
        set((s) => {
          s.history.push(current);
          if (s.history.length > 40) s.history.shift();
          s.future = [];
          s.doc = doc;
          if (ids) {
            s.ids = ids;
            s.selected = ids[0];
          }
        });
      },
      undo: () => {
        const current = record(get());
        set((s) => {
          const last = s.history.pop();
          if (last) {
            s.future.push(current);
            Object.assign(s, last);
          }
        });
      },
      redo: () => {
        const current = record(get());
        set((s) => {
          const next = s.future.pop();
          if (next) {
            s.history.push(current);
            Object.assign(s, next);
          }
        });
      },
      pick: (n) =>
        set((s) => {
          s.selected = n;
        }),
      select: (ids) =>
        set((s) => {
          s.ids = ids;
        }),
      seek: (n) =>
        set((s) => {
          s.frame = n;
        }),
      setZoom: (n) =>
        set((s) => {
          s.zoom = Math.min(700, Math.max(1, n));
        }),
    })),
  );
