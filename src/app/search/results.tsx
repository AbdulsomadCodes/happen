import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { Check, ChevronDown, ChevronLeft, SlidersHorizontal, X } from "lucide-react-native";
import { BottomSheet } from "../../components/BottomSheet";
import { Button } from "../../components/Button";
import { EventCard } from "../../components/EventCard";
import { FilterSheet } from "../../components/FilterSheet";
import { SearchField } from "../../components/SearchField";
import type { EventItem } from "../../lib/events";
import { goBack } from "../../lib/navigation";
import {
  DEFAULT_FILTERS,
  MAX_PRICE,
  SORTS,
  SORT_HINT,
  USER_LOCATION,
  applyAll,
  distanceLabel,
  type Filters,
  type Sort,
} from "../../lib/search";

export default function SearchResults() {
  const insets = useSafeAreaInsets();
  const params = useLocalSearchParams<{ q?: string }>();

  const [query, setQuery] = useState(params.q ?? "");
  const [sort, setSort] = useState<Sort>("Soonest");
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [draft, setDraft] = useState<Filters>(DEFAULT_FILTERS);
  const [view, setView] = useState<"list" | "map">("list");
  const [sortOpen, setSortOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const results = applyAll(query, filters, sort);
  const selected: EventItem | undefined =
    results.find((e) => e.id === selectedId) ?? results[0];

  const activeFilters =
    (filters.date ? 1 : 0) +
    (filters.maxPrice < MAX_PRICE ? 1 : 0) +
    (filters.distance !== "Whole city" ? 1 : 0) +
    (filters.types.length ? 1 : 0);

  const openFilters = () => {
    setDraft(filters);
    setFilterOpen(true);
  };

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12 }}>
      <View className="flex-row items-center gap-3 px-6">
        <Pressable
          onPress={() => goBack("/discover")}
          className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <SearchField value={query} onChangeText={setQuery} />
      </View>

      {/* Toolbar */}
      <View className="mt-5 flex-row items-center gap-2 px-6">
        <Pressable
          onPress={openFilters}
          className="h-11 flex-row items-center gap-2 rounded-full border-2 border-line bg-white px-4"
        >
          <SlidersHorizontal size={16} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-semibold text-sm text-ink">
            Filters{activeFilters ? ` · ${activeFilters}` : ""}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setSortOpen(true)}
          className="h-11 flex-row items-center gap-1 rounded-full border-2 border-line bg-white px-4"
        >
          <Text className="font-inter-semibold text-sm text-ink">{sort}</Text>
          <ChevronDown size={16} color="#13111C" strokeWidth={2} />
        </Pressable>

        <View className="ml-auto flex-row rounded-full bg-field p-1">
          {(["list", "map"] as const).map((v) => (
            <Pressable
              key={v}
              onPress={() => setView(v)}
              className={`h-9 items-center justify-center rounded-full px-4 ${
                view === v ? "bg-lime" : ""
              }`}
            >
              <Text
                className={`font-inter-semibold text-sm ${view === v ? "text-ink" : "text-muted"}`}
              >
                {v === "list" ? "List" : "Map"}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>

      <Text className="mt-4 px-6 font-inter-bold text-lg text-ink">
        {results.length} event{results.length === 1 ? "" : "s"}
      </Text>

      {view === "list" ? (
        <ScrollView
          className="mt-3 flex-1"
          contentContainerStyle={{
            paddingHorizontal: 24,
            gap: 12,
            paddingBottom: insets.bottom + 32,
          }}
          showsVerticalScrollIndicator={false}
        >
          {results.length === 0 ? (
            <Text className="mt-16 text-center font-inter text-base text-muted">
              No events match. Try a different search or clear a filter.
            </Text>
          ) : (
            results.map((e) => (
              <View key={e.id}>
                <EventCard event={e} onPress={() => {}} />
                <Text className="mt-1 px-3 font-inter text-xs text-muted">
                  {distanceLabel(e)} away
                </Text>
              </View>
            ))
          )}
        </ScrollView>
      ) : (
        <View
          className="mx-6 mt-3 flex-1 overflow-hidden rounded-3xl"
          style={{ marginBottom: insets.bottom + 24 }}
        >
          <MapView
            provider={PROVIDER_GOOGLE}
            style={{ flex: 1 }}
            initialRegion={{
              latitude: USER_LOCATION.lat,
              longitude: USER_LOCATION.lng,
              latitudeDelta: 0.12,
              longitudeDelta: 0.12,
            }}
          >
            {results.map((e) => (
              <Marker
                key={e.id}
                coordinate={{ latitude: e.lat, longitude: e.lng }}
                onPress={() => setSelectedId(e.id)}
                pinColor={selected?.id === e.id ? "#13111C" : "#6A12DA"}
                title={e.title}
                description={e.venue}
              />
            ))}
          </MapView>

          {selected ? (
            <View className="absolute bottom-4 left-4 right-4">
              <EventCard event={selected} onPress={() => {}} />
            </View>
          ) : null}
        </View>
      )}

      {/* Sort sheet */}
      <BottomSheet visible={sortOpen} onClose={() => setSortOpen(false)}>
        <View className="flex-row items-center justify-between">
          <Text className="font-inter-bold text-2xl text-ink">Sort by</Text>
          <Pressable
            onPress={() => setSortOpen(false)}
            className="h-10 w-10 items-center justify-center rounded-full bg-field"
          >
            <X size={18} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>

        <View className="mt-6 gap-3">
          {SORTS.map((s) => {
            const on = sort === s;
            return (
              <Pressable
                key={s}
                onPress={() => setSort(s)}
                className={`flex-row items-center justify-between rounded-2xl border-2 p-4 ${
                  on ? "border-brand bg-[#F3EEFD]" : "border-line"
                }`}
              >
                <View>
                  <Text className="font-inter-bold text-base text-ink">{s}</Text>
                  <Text className="mt-1 font-inter text-sm text-muted">{SORT_HINT[s]}</Text>
                </View>
                <View
                  className={`h-6 w-6 items-center justify-center rounded-full border-2 ${
                    on ? "border-brand bg-brand" : "border-line"
                  }`}
                >
                  {on ? <Check size={14} color="#FFFFFF" strokeWidth={3} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <View className="mt-6">
          <Button title="Show results" onPress={() => setSortOpen(false)} />
        </View>
      </BottomSheet>

      {/* Filter sheet */}
      <FilterSheet
        visible={filterOpen}
        draft={draft}
        setDraft={setDraft}
        count={applyAll(query, draft, sort).length}
        onApply={() => {
          setFilters(draft);
          setFilterOpen(false);
        }}
        onClose={() => setFilterOpen(false)}
      />
    </View>
  );
}