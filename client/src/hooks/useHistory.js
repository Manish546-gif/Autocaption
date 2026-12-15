import { useCallback } from "react";

export function useHistory({
  pastLength,
  futureLength,
  undoHistory,
  redoHistory,
  setDirty,
  setSaveState,
  setStyleState,
}) {
  const markDirty = useCallback(() => {
    setDirty(true);
    setSaveState("dirty");
    setStyleState("dirty");
  }, [setDirty, setSaveState, setStyleState]);

  const undo = useCallback(() => {
    if (!pastLength) return;
    undoHistory();
    markDirty();
  }, [pastLength, undoHistory, markDirty]);

  const redo = useCallback(() => {
    if (!futureLength) return;
    redoHistory();
    markDirty();
  }, [futureLength, redoHistory, markDirty]);

  return { undo, redo };
}
