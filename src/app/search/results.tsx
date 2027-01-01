import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Search, X } from "lucide-react-native";
import { events } from "../../lib/events";
import { EmptyState } from "../../components/EmptyState";
import { Button } from "../../components/Button";

// TEMPORARY: each filter is a simple yes/no test on an event.
// Replace these with the real rules in lib/search.ts.
type Filter = "today" | "free";
const FILTER_LABEL: Record<Filter, string> = { today: "Today", free: "Free" };
const passes = (e: (typeof events)[number], f: Filter) =>
  f === "today" ? e.id !== "sunday-brunch" : e.price === 0;

export default function SearchResults() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(params.q ?? "");
  const [filters, setFilters] = useState<Filter[]>(["today", "free"]);

  const matchesQuery = (e: (typeof events)[number]) =>
    e.title.toLowerCase().includes(query.trim().toLowerCase());

  // Results with all active filters on
  const filtered = events.filter((e) => matchesQuery(e) && filters.every((f) => passes(e, f)));

  // Count shown if the first filter is removed
  const firstFilter = filters[0];
  const countWithoutFirst = firstFilter
    ? events.filter((e) => matchesQuery(e) && filters.slice(1).every((f) => passes(e, f))).length
    : 0;

  const removeFilter = (f: Filter) => setFilters((list) => list.filter((x) => x !== f));
  const clearFilters = () => setFilters([]);

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      {/* Search bar */}
      <View className="flex-row items-center gap-3 px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <View className="h-12 flex-1 flex-row items-center gap-3 rounded-full bg-field px-5">
          <Search size={20} color="#5E5A74" strokeWidth={2} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search events"
            placeholderTextColor="#5E5A74"
            className="flex-1 font-inter text-base text-ink"
          />
        </View>
      </View>

      {/* Filter chips */}
      <View className="mt-4 flex-row flex-wrap gap-2 px-6">
        {filters.map((f) => (
          <Pressable
            key={f}
            onPress={() => removeFilter(f)}
            className="flex-row items-center gap-2 rounded-full bg-lime px-4 py-2"
          >
            <Text className="font-inter-bold text-sm text-night">{FILTER_LABEL[f]}</Text>
            <X size={14} color="#0B0812" strokeWidth={2.5} />
          </Pressable>
        ))}
      </View>

      <ScrollView
        className="mt-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24, gap: 12 }}
      >
        {filtered.length === 0 ? (
          <EmptyState
            icon={(ink) => <Search size={28} color={ink} strokeWidth={2} />}
            title={`No results for “${query}”`}
            body={
              firstFilter
                ? `Nothing matches with all filters on. Removing “${FILTER_LABEL[firstFilter]}” shows ${countWithoutFirst} events.`
                : "Nothing matches this search."
            }
            primary={
              firstFilter
                ? { title: `Remove “${FILTER_LABEL[firstFilter]}”`, onPress: () => removeFilter(firstFilter) }
                : undefined
            }
            secondary={filters.length > 0 ? { title: "Clear all filters", onPress: clearFilters } : undefined}
          />
        ) : (
          filtered.map((e) => (
            <Pressable
              key={e.id}
              onPress={() => router.push({ pathname: "/event/[id]", params: { id: e.id } })}
              className="rounded-3xl bg-card p-4"
            >
              <Text className="font-inter-bold text-base text-ink">{e.title}</Text>
            </Pressable>
          ))
        )}
      </ScrollView>
    </View>
  );
}