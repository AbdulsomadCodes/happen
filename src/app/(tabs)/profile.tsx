import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronRight, Eye, Heart, Moon, Settings, Sun } from "lucide-react-native";
import { events } from "../../lib/events";
import { MY_INTERESTS } from "../../lib/people";
import { toggleTheme, useIsDark } from "../../lib/theme";

// TEMPORARY: fixed profile details. Replace with your signed-in user's data.
const ME = {
  name: "Toheeb Wahab",
  city: "Lagos",
  connections: 12,
  stats: { upcoming: 3, saved: 5, attended: 14 },
};

// TEMPORARY: dates, times and prices are fixed until event data includes them.
const SAVED = [
  { id: "laugh-out-lagos", day: "21", month: "DEC", meta: "Sat 19:00 · Lekki", price: "From ₦8,000" },
  { id: "street-food", day: "15", month: "DEC", meta: "Sun 15:00 · Ikeja GRA", price: "₦10,000", title: "Paint & Sip Sunday" },
];

export default function ProfileTab() {
  const insets = useSafeAreaInsets();
  const dark = useIsDark();
  const [liked, setLiked] = useState<Record<string, boolean>>({
    "laugh-out-lagos": true,
    "street-food": true,
  });

  const eventImage = (id: string) => events.find((e) => e.id === id)?.image ?? events[0].image;
  const eventTitle = (id: string, fallback?: string) =>
    fallback ?? events.find((e) => e.id === id)?.title ?? "Event";

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 140 }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <Text className="font-inter-bold text-4xl tracking-tight text-ink">Profile</Text>
          <View className="flex-row items-center gap-3">
            <Pressable
              onPress={toggleTheme}
              className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
            >
              {dark ? (
                <Sun size={22} color="#F7F5FB" strokeWidth={2} />
              ) : (
                <Moon size={22} color="#13111C" strokeWidth={2} />
              )}
            </Pressable>
            <Pressable
              onPress={() => router.push("/settings")}
              className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
            >
              <Settings size={22} color={dark ? "#F7F5FB" : "#13111C"} strokeWidth={2} />
            </Pressable>
          </View>
        </View>

        {/* Identity */}
        <View className="mt-6 flex-row items-center gap-4">
          <Image
            source={require("../../../assets/images/avatar-tunde-2.png")}
            style={{ width: 96, height: 96, borderRadius: 48 }}
            contentFit="cover"
          />
          <View className="flex-1">
            <Text className="font-inter-bold text-2xl text-ink">{ME.name}</Text>
            <Text className="mt-1 font-inter text-sm text-muted">
              {ME.city} · {ME.connections} connections
            </Text>
            <Pressable onPress={() => router.push("/account/edit")}>
              <Text className="mt-1 font-inter-semibold text-sm text-brand">Edit profile</Text>
            </Pressable>
          </View>
        </View>

        {/* Stats */}
        <View className="mt-6 flex-row gap-3">
          {[
            { label: "upcoming", value: ME.stats.upcoming },
            { label: "saved", value: ME.stats.saved },
            { label: "attended", value: ME.stats.attended },
          ].map((s) => (
            <View key={s.label} className="flex-1 items-center rounded-3xl bg-card py-4">
              <Text className="font-inter-bold text-2xl text-ink">{s.value}</Text>
              <Text className="mt-0.5 font-inter text-sm text-muted">{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Interests */}
        <View className="mt-6 flex-row items-center justify-between">
          <Text className="font-inter-bold text-base text-ink">Interests</Text>
          <Pressable onPress={() => router.push("/account/edit")}>
            <Text className="font-inter-semibold text-sm text-muted">Edit</Text>
          </Pressable>
        </View>
        <View className="mt-3 flex-row flex-wrap gap-2">
          {MY_INTERESTS.map((i) => (
            <View key={i} className="rounded-full bg-lime px-4 py-2">
              <Text className="font-inter-semibold text-sm text-night">{i}</Text>
            </View>
          ))}
        </View>

        {/* Saved events */}
        <View className="mt-8 flex-row items-center justify-between">
          <Text className="font-inter-bold text-xl text-ink">Saved events</Text>
          <Pressable onPress={() => router.push("/saved")}>
            <Text className="font-inter-semibold text-sm text-muted">See all</Text>
          </Pressable>
        </View>
        <View className="mt-4 flex-row gap-3">
          {SAVED.map((s) => (
            <View key={s.id} className="flex-1">
              <View className="overflow-hidden rounded-3xl">
                <Image source={eventImage(s.id)} style={{ width: "100%", height: 130 }} contentFit="cover" />
                <View className="absolute left-2 top-2 items-center rounded-xl bg-white px-2.5 py-1">
                  <Text className="font-inter-bold text-base text-night">{s.day}</Text>
                  <Text className="font-inter-bold text-[10px] tracking-wider text-brand">{s.month}</Text>
                </View>
                <Pressable
                  onPress={() => setLiked((l) => ({ ...l, [s.id]: !l[s.id] }))}
                  className="absolute right-2 top-2 h-9 w-9 items-center justify-center rounded-full bg-white/90"
                >
                  <Heart size={18} color="#F0525A" strokeWidth={2} fill={liked[s.id] ? "#F0525A" : "none"} />
                </Pressable>
              </View>
              <Text className="mt-2 font-inter-bold text-base text-ink" numberOfLines={1}>
                {eventTitle(s.id, s.title)}
              </Text>
              <Text className="mt-0.5 font-inter text-sm text-muted">{s.meta}</Text>
              <Text className="mt-0.5 font-inter-bold text-sm text-ink">{s.price}</Text>
            </View>
          ))}
        </View>

        {/* Attended events */}
        <Pressable
          onPress={() => {}}
          className="mt-6 flex-row items-center gap-4 border-t border-hairline py-5"
        >
          <Eye size={22} color={dark ? "#F7F5FB" : "#13111C"} strokeWidth={2} />
          <View className="flex-1">
            <Text className="font-inter-semibold text-base text-ink">Attended events</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">Visible to connections only</Text>
          </View>
          <ChevronRight size={20} color={dark ? "#F7F5FB" : "#13111C"} strokeWidth={2} />
        </Pressable>
      </ScrollView>
    </View>
  );
}