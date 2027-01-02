import { useSyncExternalStore } from "react";

type ToastState = {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
} | null;

let state: ToastState = null;
let timer: ReturnType<typeof setTimeout> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function hideToast() {
  state = null;
  if (timer) clearTimeout(timer);
  timer = null;
  emit();
}

export function showToast(message: string, actionLabel?: string, onAction?: () => void) {
  if (timer) clearTimeout(timer);
  state = { id: Date.now(), message, actionLabel, onAction };
  emit();
  timer = setTimeout(hideToast, 3500);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useToast() {
  return useSyncExternalStore(subscribe, () => state);
}