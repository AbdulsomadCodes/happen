import { useSyncExternalStore } from "react";
import { events, formatPrice, type EventItem } from "./events";
import { checkout } from "./ticketFlow";
import { SERVICE_FEE, ticketsFor, type TicketType } from "./tickets";

export type MethodKind = "bank" | "card" | "wallet";
export type Method = {
  id: string;
  kind: MethodKind;
  label: string;
  last4: string;
  sub: string;
};

// TEMPORARY: saved payment methods in memory until the backend is connected.
let methods: Method[] = [
  { id: "gtb", kind: "bank", label: "GTBank", last4: "2231", sub: "Pay by bank · approved once, no codes" },
  { id: "visa", kind: "card", label: "Visa", last4: "4417", sub: "Card · your bank may ask for a code" },
  { id: "opay", kind: "wallet", label: "OPay wallet", last4: "4412", sub: "Mobile money · one tap" },
];
let selectedId = "gtb";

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

export function useMethods() {
  return useSyncExternalStore(subscribe, () => methods);
}
export function useSelectedId() {
  return useSyncExternalStore(subscribe, () => selectedId);
}
export function getSelected(): Method {
  return methods.find((m) => m.id === selectedId) ?? methods[0];
}
export function selectMethod(id: string) {
  selectedId = id;
  notify();
}
export function addMethod(m: Method) {
  methods = [m, ...methods.filter((x) => x.id !== m.id)];
  selectedId = m.id;
  notify();
}

export const money = (n: number) => formatPrice(n).replace("From ", "");

// The order being paid for, built from the ticket checkout state
export function currentOrder() {
  const event: EventItem = events.find((e) => e.id === checkout.eventId) ?? events[0];
  const types = ticketsFor(event.id);
  const ticket: TicketType = types.find((t) => t.id === checkout.ticketId) ?? types[1];
  const qty = checkout.quantity;
  const unit = checkout.unitPrice ?? ticket.price;
  const total = unit * qty + SERVICE_FEE * qty;
  return { event, ticket, qty, unit, total };
}