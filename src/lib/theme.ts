import { useSyncExternalStore } from "react";

let dark = false;
const listeners = new Set<() => void>();

export function toggleTheme() {
  dark = !dark;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Any screen can call this to know if dark mode is on
export function useIsDark() {
  return useSyncExternalStore(subscribe, () => dark);
}