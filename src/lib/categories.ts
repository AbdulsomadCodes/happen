import type { ImageSource } from "expo-image";
import type { Category } from "./events";

export const categories: { name: Category; count: number; image: ImageSource }[] = [
  { name: "Music", count: 42, image: require("../../assets/images/cat-music.png") },
  { name: "Food", count: 18, image: require("../../assets/images/cat-food.png") },
  { name: "Comedy", count: 9, image: require("../../assets/images/cat-comedy.png") },
  { name: "Technology", count: 12, image: require("../../assets/images/cat-technology.png") },
  { name: "Nightlife", count: 27, image: require("../../assets/images/cat-nightlife.png") },
  { name: "Art", count: 14, image: require("../../assets/images/cat-art.png") },
  { name: "Wellness", count: 7, image: require("../../assets/images/cat-wellness.png") },
  { name: "Business", count: 11, image: require("../../assets/images/cat-business.png") },
];