import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { Heart } from "lucide-react-native";
import { formatPrice, type EventItem } from "../lib/events";

export function EventCard({ event, onPress }: { event: EventItem; onPress?: () => void }) {
  const [saved, setSaved] = useState(false);

  return (
    <Pressable
      onPress={onPress}
      className="flex-row items-center gap-4 rounded-3xl bg-white p-3"
    >
      <Image
        source={event.image}
        style={{ width: 88, height: 88, borderRadius: 18 }}
        contentFit="cover"
      />
      <View className="flex-1">
        {event.sellingFast ? (
          <View className="mb-2 self-start rounded-full bg-[#F0525A] px-3 py-1">
            <Text className="font-inter-semibold text-xs text-white">Selling fast</Text>
          </View>
        ) : null}
        <Text className="font-inter-bold text-base text-ink" numberOfLines={2}>
          {event.title}
        </Text>
        <Text className="mt-1 font-inter text-sm text-muted" numberOfLines={1}>
          {event.time} · {event.venue}
        </Text>
        <Text className="mt-1 font-inter-semibold text-sm text-ink">{formatPrice(event.price)}</Text>
      </View>
      <Pressable onPress={() => setSaved((s) => !s)} hitSlop={10}>
        <Heart
          size={22}
          color="#13111C"
          strokeWidth={2}
          fill={saved ? "#13111C" : "none"}
        />
      </Pressable>
    </Pressable>
  );
}