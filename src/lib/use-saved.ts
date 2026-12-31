"use client";

import { useCallback, useMemo, useSyncExternalStore } from "react";

// Demo persistence in this browser only. Replace with API calls once there is a backend.
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useSaved<T>(key: string, fallback: T) {
  const raw = useSyncExternalStore(subscribe, () => localStorage.getItem(`mih:${key}`), () => null);
  const initial = JSON.stringify(fallback);
  const value = useMemo(() => JSON.parse(raw ?? initial) as T, [raw, initial]);
  const save = useCallback(
    (next: T) => {
      localStorage.setItem(`mih:${key}`, JSON.stringify(next));
      listeners.forEach((listener) => listener());
    },
    [key],
  );
  return [value, save] as const;
}
