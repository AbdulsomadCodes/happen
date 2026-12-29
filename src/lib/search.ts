import { events, type EventItem } from "./events";

export const SORTS = ["Soonest", "Nearest", "Lowest price", "Most popular"] as const;
export type Sort = (typeof SORTS)[number];

export const SORT_HINT: Record<Sort, string> = {
  Soonest: "Starting first at the top",
  Nearest: "Closest to you first",
  "Lowest price": "Cheapest tickets first",
  "Most popular": "Most people going",
};

export const DATES = ["Today", "Tomorrow", "This weekend"] as const;
export type DateOpt = (typeof DATES)[number];

export const DISTANCES = ["Within 5 km", "Whole city"] as const;
export type DistanceOpt = (typeof DISTANCES)[number];

export const EVENT_TYPES = ["Concert", "Party", "Workshop", "Networking"] as const;
export type EventKind = (typeof EVENT_TYPES)[number];

// Price slider stops, in naira. The last stop means "any price".
export const PRICE_STOPS = [0, 5000, 10000, 15000, 20000, 30000, 40000, 50000];
export const MAX_PRICE = PRICE_STOPS[PRICE_STOPS.length - 1];

export type Filters = {
  date: DateOpt | null;        // null means any date
  distance: DistanceOpt;
  maxPrice: number;            // MAX_PRICE means any price
  types: EventKind[];          // empty means all types
};

export const DEFAULT_FILTERS: Filters = {
  date: null,
  distance: "Whole city",
  maxPrice: MAX_PRICE,
  types: [],
};

// TEMPORARY: a fixed reference point in Lagos. Replace with expo-location's current position.
export const USER_LOCATION = { lat: 6.4541, lng: 3.3841 };

export function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-US")}`;
}

// TEMPORARY: derives an event type from its category until events have an explicit type field.
export function eventKind(e: EventItem): EventKind {
  switch (e.category) {
    case "Music":
      return "Concert";
    case "Business":
      return "Networking";
    case "Technology":
    case "Art":
    case "Wellness":
      return "Workshop";
    default:
      return "Party";
  }
}

const DAY_RANK: Record<EventItem["day"], number> = {
  Today: 0,
  "This weekend": 1,
  Weeknight: 2,
  Later: 3,
};

// Straight-line distance in km between the user and an event (haversine formula)
export function distanceKm(e: EventItem) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(e.lat - USER_LOCATION.lat);
  const dLng = toRad(e.lng - USER_LOCATION.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(USER_LOCATION.lat)) *
      Math.cos(toRad(e.lat)) *
      Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export function distanceLabel(e: EventItem) {
  return `${distanceKm(e).toFixed(1)} km`;
}

function matches(e: EventItem, q: string) {
  return [e.title, e.tag, e.category, e.venue, e.hostedBy].some((v) =>
    v.toLowerCase().includes(q)
  );
}

export function applyAll(query: string, f: Filters, sort: Sort): EventItem[] {
  const q = query.trim().toLowerCase();

  const list = events.filter((e) => {
    if (q && !matches(e, q)) return false;
    if (f.date && e.day !== f.date) return false;
    if (f.maxPrice < MAX_PRICE && e.price > f.maxPrice) return false;
    if (f.types.length && !f.types.includes(eventKind(e))) return false;
    if (f.distance === "Within 5 km" && distanceKm(e) > 5) return false;
    return true;
  });

  return [...list].sort((a, b) => {
    switch (sort) {
      case "Lowest price":
        return a.price - b.price;
      case "Most popular":
        return b.attendees - a.attendees;
      case "Nearest":
        return distanceKm(a) - distanceKm(b);
      default:
        return DAY_RANK[a.day] - DAY_RANK[b.day] || a.dayNum - b.dayNum;
    }
  });
}

export function searchEvents(query: string): EventItem[] {
  return applyAll(query, DEFAULT_FILTERS, "Soonest");
}