import { useSyncExternalStore } from "react";

let city = "Lagos";
const listeners = new Set<() => void>();

export function setCity(next: string) {
  city = next;
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useCity() {
  return useSyncExternalStore(subscribe, () => city);
}