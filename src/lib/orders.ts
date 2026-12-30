import { useSyncExternalStore } from "react";
import type { ImageSource } from "expo-image";

export type Order = {
  id: string;
  eventId: string;
  title: string;
  time: string;
  venue: string;
  image: ImageSource;
  ticketName: string;
  quantity: number;
  total: number;
  createdAt: string;
};

// TEMPORARY: in-memory orders until the backend is connected.
let orders: Order[] = [];
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useOrders() {
  return useSyncExternalStore(subscribe, () => orders);
}

export function addOrder(order: Order) {
  orders = [order, ...orders];
  notify();
}