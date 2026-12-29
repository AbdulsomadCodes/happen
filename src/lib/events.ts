import type { ImageSource } from "expo-image";

export type Category =
  | "Music" | "Food" | "Comedy" | "Technology"
  | "Nightlife" | "Art" | "Wellness" | "Business";

export type EventItem = {
  id: string;
  title: string;
  category: Category;
  tag: string;
  day: "Today" | "This weekend" | "Weeknight" | "Later";
  dayNum: number;
  month: string;
  time: string;
  venue: string;
  price: number;
  sellingFast?: boolean;
  image: ImageSource;
  hostedBy: string;
  description: string;
  attendees: number;
  lat: number;
  lng: number;
};

// TEMPORARY: mock events until the backend is connected.
export const events: EventItem[] = [
  {
    id: "afrobeats-roof",
    title: "Afrobeats on the Roof",
    category: "Music",
    tag: "Afrobeats",
    day: "This weekend",
    dayNum: 14,
    month: "DEC",
    time: "Sat 20:00",
    venue: "Victoria Island",
    price: 15000,
    sellingFast: true,
    image: require("../../assets/images/event-afrobeats.png"),
    hostedBy: "Blue Note Collective",
    description: "An open-air Afrobeats night on a rooftop over the lagoon.",
    attendees: 128,
    lat: 6.4281,
    lng: 3.4219,
  },
  {
    id: "jazz-blues",
    title: "Jazz & Blues Night",
    category: "Music",
    tag: "Live bands",
    day: "This weekend",
    dayNum: 13,
    month: "DEC",
    time: "Fri 19:30",
    venue: "Lekki Phase 1",
    price: 12000,
    image: require("../../assets/images/event-jazz.png"),
    hostedBy: "Blue Note Collective",
    description: "Live jazz and blues with local musicians and a late set.",
    attendees: 84,
    lat: 6.4474,
    lng: 3.4727,
  },
  {
    id: "highlife-sundays",
    title: "Highlife Sundays",
    category: "Music",
    tag: "Afrobeats",
    day: "This weekend",
    dayNum: 15,
    month: "DEC",
    time: "Sun 17:00",
    venue: "Surulere",
    price: 6000,
    image: require("../../assets/images/event-highlife.png"),
    hostedBy: "Surulere Sounds",
    description: "Highlife bands and street food on a Sunday afternoon.",
    attendees: 96,
    lat: 6.4995,
    lng: 3.3555,
  },
  {
    id: "laugh-out-lagos",
    title: "Laugh Out Lagos",
    category: "Comedy",
    tag: "Stand-up",
    day: "Weeknight",
    dayNum: 21,
    month: "DEC",
    time: "Sat 19:00",
    venue: "Lekki",
    price: 8000,
    image: require("../../assets/images/event-comedy.png"),
    hostedBy: "Laugh Out",
    description: "A night of stand-up from Lagos' best comics.",
    attendees: 210,
    lat: 6.4698,
    lng: 3.5852,
  },
  {
    id: "sunday-brunch",
    title: "Sunday Jazz Brunch",
    category: "Food",
    tag: "Brunch",
    day: "This weekend",
    dayNum: 15,
    month: "DEC",
    time: "Sun 11:00",
    venue: "Victoria Island",
    price: 18000,
    image: require("../../assets/images/event-brunch.png"),
    hostedBy: "Eat Lagos",
    description: "A relaxed brunch with live jazz on the terrace.",
    attendees: 57,
    lat: 6.4281,
    lng: 3.4219,
  },
  {
    id: "street-food",
    title: "Street Food Festival",
    category: "Food",
    tag: "Street food",
    day: "Later",
    dayNum: 21,
    month: "DEC",
    time: "Sun 12:00",
    venue: "Freedom Park, Lagos Island",
    price: 5000,
    image: require("../../assets/images/event-food.png"),
    hostedBy: "Eat Lagos",
    description: "Taste the best street food from across the city.",
    attendees: 310,
    lat: 6.4541,
    lng: 3.3841,
  },
];

export function formatPrice(price: number) {
  return price === 0 ? "Free" : `From ₦${price.toLocaleString("en-US")}`;
}