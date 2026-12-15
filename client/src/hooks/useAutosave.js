import { useEffect } from "react";

export function useAutosave({ dirty, conflict, loading, save, saveTick, delay = 900 }) {
  useEffect(() => {
    if (!dirty || conflict || loading) return undefined;
    const timer = setTimeout(() => {
      save();
    }, delay);
    return () => clearTimeout(timer);
  }, [dirty, conflict, loading, save, saveTick, delay]);
}
