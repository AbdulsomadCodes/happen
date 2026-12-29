import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, ChevronDown, MapPin } from "lucide-react-native";
import { EventCard } from "../../components/EventCard";
import { HeroEvent } from "../../components/HeroEvent";
import { Pill } from "../../components/Pill";
import { events } from "../../lib/events";

// TEMPORARY: the name and city come from onboarding and the profile once they're wired up.
const FIRST_NAME = "Toheeb";
const CITY = "Lagos";
const FILTERS = ["This weekend", "Today", "Nearby", "Free", "Music"];

export default function Home() {
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState("This weekend");

  const hero = events[0];
  const forYou = events.filter((e) => e.category === "Music");

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 120,
        }}
      >
        <View className="flex-row items-center justify-between">
          <Pressable className="h-12 flex-row items-center gap-2 rounded-full bg-field px-4">
            <MapPin size={18} color="#13111C" strokeWidth={2} />
            <Text className="font-inter-bold text-base text-ink">{CITY}</Text>
            <ChevronDown size={16} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Pressable className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white">
            <Bell size={20} color="#13111C" strokeWidth={2} />
            <View className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#F0525A]" />
          </Pressable>
        </View>

        <Text className="mt-6 font-inter text-sm text-muted">Good evening, {FIRST_NAME}</Text>
        <Text className="mt-1 font-inter-bold text-3xl tracking-tight text-ink">
          This weekend in {CITY}
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10, paddingVertical: 20 }}
        >
          {FILTERS.map((f) => (
            <Pill key={f} label={f} active={filter === f} onPress={() => setFilter(f)} />
          ))}
        </ScrollView>

        <HeroEvent
          event={hero}
          onPress={() =>
            router.push({ pathname: "/collection/[id]", params: { id: "december-weekends" } })
          }
        />

        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-inter-bold text-xl text-ink">Because you like Music</Text>
          <Pressable onPress={() => router.push("/category/Music")}>
            <Text className="font-inter-semibold text-sm text-brand">See all</Text>
          </Pressable>
        </View>

        <View className="mt-4 gap-3">
          {forYou.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}