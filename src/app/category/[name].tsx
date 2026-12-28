import { useState } from "react";
import { ScrollView, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthHeader } from "../../components/AuthHeader";
import { EventCard } from "../../components/EventCard";
import { Pill } from "../../components/Pill";
import { events, type Category } from "../../lib/events";

const DATE_FILTERS = ["Today", "This weekend", "Under ₦20k"];

export default function CategoryScreen() {
  const insets = useSafeAreaInsets();
  const { name = "Music" } = useLocalSearchParams<{ name?: Category }>();
  const category = name as Category;

  const inCategory = events.filter((e) => e.category === category);
  const tags = Array.from(new Set(inCategory.map((e) => e.tag)));

  const [tag, setTag] = useState<string | null>(null);
  const [dateFilter, setDateFilter] = useState("This weekend");

  const shown = inCategory.filter((e) => {
    if (tag && e.tag !== tag) return false;
    if (dateFilter === "This weekend") return e.day === "This weekend";
    if (dateFilter === "Today") return e.day === "Today";
    if (dateFilter === "Under ₦20k") return e.price < 20000;
    return true;
  });

  return (
    <View className="flex-1 bg-surface">
      <AuthHeader title={category} />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 16,
          paddingBottom: insets.bottom + 32,
        }}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 20 }}>
          <Text
            onPress={() => setTag(null)}
            className={`font-inter-semibold text-base ${tag === null ? "text-ink underline" : "text-muted"}`}
          >
            All
          </Text>
          {tags.map((t) => (
            <Text
              key={t}
              onPress={() => setTag(t)}
              className={`font-inter-semibold text-base ${tag === t ? "text-ink underline" : "text-muted"}`}
            >
              {t}
            </Text>
          ))}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ gap: 10, paddingVertical: 20 }}
        >
          {DATE_FILTERS.map((f) => (
            <Pill key={f} label={f} active={dateFilter === f} onPress={() => setDateFilter(f)} />
          ))}
        </ScrollView>

        <View className="gap-3">
          {shown.length === 0 ? (
            <Text className="mt-10 text-center font-inter text-base text-muted">
              No events match these filters yet.
            </Text>
          ) : (
            shown.map((e) => <EventCard key={e.id} event={e} onPress={() => {}} />)
          )}
        </View>
      </ScrollView>
    </View>
  );
}