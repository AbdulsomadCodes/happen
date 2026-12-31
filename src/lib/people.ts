import type { ImageSource } from "expo-image";

// TEMPORARY: mock data. Replace with your connections store or API.
export type Person = {
  id: string;
  name: string;
  status: string;
  interests: string[];
  photo: ImageSource;
  connected: boolean;
  pending?: boolean;
  bio?: string;
  city?: string;
  since?: string;
};

export const MY_INTERESTS = ["Music", "Food", "Art"];

const A = require("../../assets/images/avatar-ada.png");
const B = require("../../assets/images/avatar-tunde.png");
const C = require("../../assets/images/avatar-tunde-2.png");

export const EVENT_INFO = {
  jazz: {
    title: "Jazz & Blues Night",
    meta: "Fri 13 Dec · 19:00 · Lekki Phase 1",
    members: 42,
    image: require("../../assets/images/event-jazz.png") as ImageSource,
  },
  afro: {
    title: "Afrobeats on the Roof",
    meta: "Sat 20:00 · Victoria Island",
    members: 118,
    image: require("../../assets/images/event-afrobeats.png") as ImageSource,
  },
};

export const PEOPLE: Person[] = [
  { id: "kemi", name: "Kemi M.", status: "Connected · going with 1", interests: ["Music", "Food"], photo: A, connected: true },
  { id: "kwame", name: "Kwame A.", status: "Connected", interests: ["Music", "Art"], photo: B, connected: true },
  {
    id: "tunde",
    name: "Tunde B.",
    status: "Music, Food · 3 events in common",
    interests: ["Music", "Food", "Technology", "Comedy"],
    photo: C,
    connected: false,
    bio: "Weekend drummer, weekday product designer. Always down for live music and a good suya spot.",
    city: "Lagos",
    since: "2025",
  },
  { id: "ada", name: "Ada E.", status: "Music · 1 event in common", interests: ["Music"], photo: A, connected: false },
  { id: "zainab", name: "Zainab Y.", status: "Art, Music", interests: ["Art", "Music"], photo: A, connected: false, pending: true },
];

export const REQUESTS = [
  { id: "zainab", name: "Zainab Y.", note: "Met via Jazz & Blues Night · Art, Music", photo: A },
  { id: "ada", name: "Ada E.", note: "Going to Afrobeats on the Roof · Music", photo: A },
];

export function getPerson(id: string) {
  return PEOPLE.find((p) => p.id === id);
}