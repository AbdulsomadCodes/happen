import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Heart } from "lucide-react-native";
import type { EventItem } from "../lib/events";

const heroPhoto = require("../../assets/images/hero-afrobeats.png");
const avatars = [
  require("../../assets/images/avatar-ada.png"),
  require("../../assets/images/avatar-tunde.png"),
  require("../../assets/images/avatar-tunde-2.png"),
];

// Violet from the design's gradient: transparent at the top, solid at the bottom
const VIOLET = "30, 14, 60";

export function HeroEvent({
  event,
  onPress,
  goingNames = "Kemi, Tunde",
  goingCount = 38,
}: {
  event: EventItem;
  onPress?: () => void;
  goingNames?: string;
  goingCount?: number;
}) {
  return (
    <Pressable onPress={onPress} className="h-[340px] overflow-hidden rounded-[32px]">
      <Image source={heroPhoto} style={{ width: "100%", height: "100%" }} contentFit="cover" />
      <LinearGradient
        colors={[`rgba(${VIOLET}, 0)`, `rgba(${VIOLET}, 0.6)`, `rgba(${VIOLET}, 0.95)`]}
        locations={[0.3, 0.6, 1]}
        style={{ position: "absolute", left: 0, right: 0, top: 0, bottom: 0 }}
      />

      <View className="absolute left-4 top-4 rounded-full bg-lime px-4 py-2">
        <Text className="font-inter-bold text-sm text-ink">This weekend</Text>
      </View>

      <View className="absolute right-4 top-4 h-11 w-11 items-center justify-center rounded-full bg-black/40">
        <Heart size={20} color="#FFFFFF" strokeWidth={2} />
      </View>

      <View className="absolute bottom-5 left-5 right-5">
        <Text className="font-inter-bold text-3xl leading-9 text-white">{event.title}</Text>
        <Text className="mt-2 font-inter-medium text-base text-white/90">
           {event.time} · {event.venue}
      </Text>

        <View className="mt-4 flex-row items-center">
          {avatars.map((src, i) => (
            <Image
              key={i}
              source={src}
              style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                borderWidth: 2,
                borderColor: "#FFFFFF",
                marginLeft: i === 0 ? 0 : -10,
              }}
              contentFit="cover"
            />
          ))}
          <View
            className="items-center justify-center rounded-full border-2 border-white bg-[#F0525A]"
            style={{ width: 36, height: 36, marginLeft: -10 }}
          >
            <Text className="font-inter-bold text-xs text-ink">+{goingCount}</Text>
          </View>
          <Text className="ml-3 font-inter-medium text-sm text-white">
            {goingNames} +{goingCount} going
          </Text>
        </View>
      </View>
    </Pressable>
  );
}