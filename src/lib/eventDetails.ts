import type { ImageSource } from "expo-image";
import type { EventItem } from "./events";

export type LineupItem = { time: string; name: string; role: string; image: ImageSource };
export type Person = { name: string; image: ImageSource };

export type EventDetail = {
  soldOut: boolean;
  ticketsLeft: number;
  about: string;
  lineup: LineupItem[];
  going: Person[];
  goingCount: number;
  ageLimit: string;
  dressCode: string;
  refundNote: string;
  organiser: { name: string; image: ImageSource; verified: boolean };
};

const avatarAda = require("../../assets/images/avatar-ada.png");
const avatarTunde = require("../../assets/images/avatar-tunde.png");
const userKemi = require("../../assets/images/user-kemi.png");
const orgImage = require("../../assets/images/org-rooftop-sessions.png");

const ORGANISER = { name: "Rooftop Sessions", image: orgImage, verified: true };
const GOING = [
  { name: "Kemi", image: userKemi },
  { name: "Tunde", image: avatarTunde },
  { name: "Ada", image: avatarAda },
];

// TEMPORARY: detail data is mock until the backend is connected.
const DETAILS: Record<string, EventDetail> = {
  "afrobeats-roof": {
    soldOut: false,
    ticketsLeft: 40,
    about:
      "An open-air night of Afrobeats and Amapiano above the lagoon. Three sets, a full bar and the best sunset view in VI.",
    lineup: [
      { time: "20:00", name: "DJ Faaz", role: "Warm-up set", image: require("../../assets/images/artist-dj-faaz.png") },
      { time: "21:30", name: "Ayo Bassey", role: "Live band", image: require("../../assets/images/artist-ayo-bassey.png") },
      { time: "23:00", name: "Kiki Ade", role: "Headline", image: require("../../assets/images/artist-kiki-ade.png") },
    ],
    going: GOING,
    goingCount: 38,
    ageLimit: "18+",
    dressCode: "Dress code: smart casual",
    refundNote: "Refunds until 12 Dec · read policy",
    organiser: ORGANISER,
  },
  "jazz-blues": {
    soldOut: true,
    ticketsLeft: 0,
    about: "Live jazz and blues with local musicians and a late set.",
    lineup: [],
    going: GOING,
    goingCount: 84,
    ageLimit: "18+",
    dressCode: "Dress code: smart casual",
    refundNote: "Refunds until 10 Dec · read policy",
    organiser: { name: "Blue Note Collective", image: orgImage, verified: false },
  },
};

// Used for any event without its own detail entry
export function detailFor(event: EventItem): EventDetail {
  return (
    DETAILS[event.id] ?? {
      soldOut: false,
      ticketsLeft: 20,
      about: event.description,
      lineup: [],
      going: GOING,
      goingCount: event.attendees,
      ageLimit: "All ages",
      dressCode: "Dress code: none",
      refundNote: "Refunds until 10 Dec · read policy",
      organiser: { name: event.hostedBy, image: orgImage, verified: false },
    }
  );
}