export type TicketType = {
  id: string;
  name: string;
  price: number;
  note: string;
  soldOut: boolean;
  left?: number;
};

// TEMPORARY: ticket types per event. Replace with your ticketing API.
export const TICKET_TYPES: Record<string, TicketType[]> = {
  "afrobeats-roof": [
    { id: "early", name: "Early-bird", price: 10000, note: "Sold out · ended 1 Dec", soldOut: true },
    { id: "regular", name: "Regular", price: 15000, note: "General entry", soldOut: false, left: 40 },
    { id: "vip", name: "VIP", price: 40000, note: "Fast entry, lounge, 1 drink", soldOut: false, left: 12 },
  ],
};

export const SERVICE_FEE = 375; // per ticket, in naira
export const MAX_PER_ORDER = 6;

// TEMPORARY: a simulated price change applied to Regular on review.
export const PRICE_BUMP = { ticketId: "regular", from: 15000, to: 16375 };

export function ticketsFor(eventId: string): TicketType[] {
  return TICKET_TYPES[eventId] ?? TICKET_TYPES["afrobeats-roof"];
}