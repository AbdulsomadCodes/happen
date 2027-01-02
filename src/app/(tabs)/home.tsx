import { useEffect, useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, ChevronDown, MapPin } from "lucide-react-native";
import { EventCard } from "../../components/EventCard";
import { HeroEvent } from "../../components/HeroEvent";
import { HomeEmptyWeek } from "../../components/HomeEmptyWeek";
import { HomeSkeleton } from "../../components/HomeSkeleton";
import { OfflineBanner } from "../../components/OfflineBanner";
import { ErrorBanner } from "../../components/ErrorBanner";
import { Pill } from "../../components/Pill";
import { events } from "../../lib/events";
import { useIsOnline } from "../../lib/network";
import { useCity } from "../../lib/city";

// TEMPORARY: the name comes from onboarding and the profile once they're wired up.
const FIRST_NAME = "Toheeb";
const FILTERS = ["This weekend", "Today", "Nearby", "Free", "Music"];

export default function Home() {
  const insets = useSafeAreaInsets();
  const online = useIsOnline();
  const CITY = useCity();
  const [filter, setFilter] = useState("This weekend");
  const [weekOffset, setWeekOffset] = useState(0);
  // TEMPORARY: set to true to preview the retry banner. Replace with your feed request's error state.
  const [feedError, setFeedError] = useState(false);

  // TEMPORARY: simulates a network load. Replace with your real data loading state.
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  // TEMPORARY: the week filter. Replace with a real date check once events have dates.
  // weekOffset moves the window forward one week each time "Show next week" is tapped.
  const weekEvents = weekOffset === 0 ? events : [];

  const hero = events[0];
  const forYou = events.filter((e) => e.category === "Music");

  // All hooks are above these early returns, so the hook order never changes.
  if (loading) {
    return <HomeSkeleton city={CITY} />;
  }

  if (weekEvents.length === 0) {
    return <HomeEmptyWeek city={CITY} onShowNextWeek={() => setWeekOffset((w) => w + 1)} />;
  }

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
          <Pressable
            onPress={() => router.push("/location")}
            className="h-12 flex-row items-center gap-2 rounded-full bg-field px-4"
          >
            <MapPin size={18} color="#13111C" strokeWidth={2} />
            <Text className="font-inter-bold text-base text-ink">{CITY}</Text>
            <ChevronDown size={16} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Pressable
            onPress={() => router.push("/notifications")}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-card"
          >
            <Bell size={20} color="#13111C" strokeWidth={2} />
            <View className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#F0525A]" />
          </Pressable>
        </View>

        {feedError ? (
          <View className="mt-4">
            <ErrorBanner
              title="Couldn’t load new events."
              body="Showing your last feed."
              onRetry={() => setFeedError(false)}
            />
          </View>
        ) : null}

        {!online ? (
          <View className="mt-4">
            {/* TEMPORARY: replace with the real time since the last sync */}
            <OfflineBanner savedAgo="2 hours ago" />
          </View>
        ) : null}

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