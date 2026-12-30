// TEMPORARY: in-memory checkout state until the backend is connected.
export const checkout: {
  eventId?: string;
  ticketId?: string;
  quantity: number;
  unitPrice?: number;
  orderId?: string;
} = { quantity: 2 };