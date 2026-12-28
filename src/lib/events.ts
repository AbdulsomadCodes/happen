export type Category = "Music" | "Tech" | "Food" | "Sports" | "Art";

export type Event = {
  id: string;
  title: string;
  category: Category;
  date: string;
  venue: string;
  city: string;
  price: number;
  attendees: number;
  hostedBy: string;
  description: string;
  color: string;
};

// TEMPORARY: mock events until the backend is connected.
export const events: Event[] = [
  {
    id: "lagos-jazz",
    title: "Lagos Jazz Night",
    category: "Music",
    date: "Sat 14 Dec · 7:00pm",
    venue: "Terra Culture, Victoria Island",
    city: "Lagos",
    price: 15000,
    attendees: 128,
    hostedBy: "Blue Note Collective",
    description: "An evening of live jazz with local musicians and a late-night set.",
    color: "#6A12DA",
  },
  {
    id: "abuja-tech",
    title: "Abuja Dev Meetup",
    category: "Tech",
    date: "Thu 19 Dec · 6:30pm",
    venue: "Co-creation Hub, Yaba",
    city: "Lagos",
    price: 0,
    attendees: 64,
    hostedBy: "Devs Lagos",
    description: "Talks, demos and networking for developers and designers.",
    color: "#2563EB",
  },
  {
    id: "lagos-food",
    title: "Street Food Festival",
    category: "Food",
    date: "Sun 21 Dec · 12:00pm",
    venue: "Freedom Park, Lagos Island",
    city: "Lagos",
    price: 5000,
    attendees: 310,
    hostedBy: "Eat Lagos",
    description: "Taste the best street food from across the city.",
    color: "#EA580C",
  },
];

export function formatPrice(price: number) {
  return price === 0 ? "Free" : `₦${price.toLocaleString("en-US")}`;
}