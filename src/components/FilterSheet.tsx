import { Pressable, Text, View } from "react-native";
import { CalendarDays, X } from "lucide-react-native";
import { BottomSheet } from "./BottomSheet";
import { Button } from "./Button";
import { Pill } from "./Pill";
import {
  DATES,
  DEFAULT_FILTERS,
  DISTANCES,
  EVENT_TYPES,
  MAX_PRICE,
  PRICE_STOPS,
  formatNaira,
  type EventKind,
  type Filters,
} from "../lib/search";

type Props = {
  visible: boolean;
  draft: Filters;
  setDraft: (f: Filters) => void;
  count: number;
  onApply: () => void;
  onClose: () => void;
};

export function FilterSheet({ visible, draft, setDraft, count, onApply, onClose }: Props) {
  const toggleType = (t: EventKind) =>
    setDraft({
      ...draft,
      types: draft.types.includes(t)
        ? draft.types.filter((x) => x !== t)
        : [...draft.types, t],
    });

  const stopIndex = Math.max(PRICE_STOPS.indexOf(draft.maxPrice), 0);
  const fillPct = (stopIndex / (PRICE_STOPS.length - 1)) * 100;
  const priceLabel = draft.maxPrice >= MAX_PRICE ? "Any price" : `Up to ${formatNaira(draft.maxPrice)}`;

  return (
    <BottomSheet visible={visible} onClose={onClose}>
      {/* Header */}
      <View className="flex-row items-center">
        <Text className="flex-1 font-inter-bold text-2xl text-ink">Filters</Text>
        <Pressable onPress={() => setDraft(DEFAULT_FILTERS)} hitSlop={8} className="mr-4">
          <Text className="font-inter-semibold text-base text-ink underline">Reset</Text>
        </Pressable>
        <Pressable
          onPress={onClose}
          className="h-10 w-10 items-center justify-center rounded-full bg-field"
        >
          <X size={18} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      {/* Date */}
      <Text className="mb-3 mt-6 font-inter-semibold text-sm text-ink">Date</Text>
      <View className="flex-row flex-wrap gap-2">
        {DATES.map((d) => (
          <Pill
            key={d}
            label={d}
            active={draft.date === d}
            onPress={() => setDraft({ ...draft, date: draft.date === d ? null : d })}
          />
        ))}
        {/* TEMPORARY: date picker is a placeholder until a date picker package is added */}
        <Pressable
          onPress={() => {}}
          className="h-11 flex-row items-center gap-2 rounded-full border-2 border-line bg-white px-5"
        >
          <CalendarDays size={16} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-semibold text-sm text-ink">Pick dates</Text>
        </Pressable>
      </View>

      {/* Price */}
      <View className="mt-6 flex-row items-center justify-between">
        <Text className="font-inter-semibold text-sm text-ink">Price</Text>
        <Text className="font-inter-bold text-sm text-ink">{priceLabel}</Text>
      </View>
      <View className="mt-4 h-8 justify-center">
        <View className="h-1 rounded-full bg-hairline" />
        <View
          className="absolute left-0 h-1 rounded-full bg-brand"
          style={{ width: `${fillPct}%` }}
        />
        <View className="absolute left-0 right-0 flex-row justify-between">
          {PRICE_STOPS.map((p) => {
            const on = p === draft.maxPrice;
            return (
              <Pressable
                key={p}
                onPress={() => setDraft({ ...draft, maxPrice: p })}
                hitSlop={10}
                className={`h-6 w-6 rounded-full border-2 bg-white ${
                  on ? "border-brand" : "border-hairline"
                }`}
              />
            );
          })}
        </View>
      </View>
      <View className="mt-2 flex-row justify-between">
        <Text className="font-inter text-sm text-muted">Free</Text>
        <Text className="font-inter text-sm text-muted">{formatNaira(MAX_PRICE)}+</Text>
      </View>

      {/* Distance */}
      <Text className="mb-3 mt-6 font-inter-semibold text-sm text-ink">Distance</Text>
      <View className="flex-row rounded-full bg-field p-1">
        {DISTANCES.map((d) => {
          const on = draft.distance === d;
          return (
            <Pressable
              key={d}
              onPress={() => setDraft({ ...draft, distance: d })}
              className={`h-11 flex-1 items-center justify-center rounded-full ${
                on ? "bg-lime" : ""
              }`}
            >
              <Text className={`font-inter-semibold text-sm ${on ? "text-ink" : "text-muted"}`}>
                {d}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {/* Event type */}
      <Text className="mb-3 mt-6 font-inter-semibold text-sm text-ink">Event type</Text>
      <View className="flex-row flex-wrap gap-2">
        {EVENT_TYPES.map((t) => (
          <Pill key={t} label={t} active={draft.types.includes(t)} onPress={() => toggleType(t)} />
        ))}
      </View>

      <View className="mt-8">
        <Button
          title={`Show ${count} event${count === 1 ? "" : "s"}`}
          onPress={onApply}
        />
      </View>
    </BottomSheet>
  );
}