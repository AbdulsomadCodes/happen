import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { Heart } from "lucide-react-native";
import type { EventItem } from "../lib/events";

const heroPhoto = require("../../assets/images/hero-weekend.png");

export function HeroEvent({ event, onPress }: { event: EventItem; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress} className="h-[340px] overflow-hidden rounded-[32px]">
      <Image source={heroPhoto} style={{ width: "100%", height: "100%" }} contentFit="cover" />
      <LinearGradient
        colors={["rgba(11,8,18,0)", "rgba(11,8,18,0.95)"]}
        style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 200 }}
      />

      <View className="absolute left-4 top-4 rounded-full bg-lime px-4 py-2">
        <Text className="font-inter-bold text-sm text-ink">This weekend</Text>
      </View>

      <View className="absolute right-4 top-4 h-11 w-11 items-center justify-center rounded-full bg-black/40">
        <Heart size={20} color="#FFFFFF" strokeWidth={2} />
      </View>

      <View className="absolute bottom-5 left-5 right-5">
        <Text className="font-inter-bold text-3xl leading-9 text-white">{event.title}</Text>
        <Text className="mt-2 font-inter text-sm text-white/80">
          {event.time} · {event.venue}
        </Text>
      </View>
    </Pressable>
  );
}