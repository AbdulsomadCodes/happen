import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { Pill } from "../../components/Pill";
import { SearchField } from "../../components/SearchField";
import { goBack } from "../../lib/navigation";
import { searchEvents } from "../../lib/search";

// TEMPORARY: recent searches live in memory until the backend is connected.
const RECENT = ["jazz", "Harbour Terrace"];

export default function SearchScreen() {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState("");
  const q = query.trim();
  const suggestions = q ? searchEvents(q).slice(0, 5) : [];

  const submit = (value: string) =>
    router.push({ pathname: "/search/results", params: { q: value.trim() } });

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12 }}>
      <View className="flex-row items-center gap-3 px-6">
        <Pressable
          onPress={() => goBack("/discover")}
          className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <SearchField
          value={query}
          onChangeText={setQuery}
          onSubmit={() => submit(query)}
          autoFocus
        />
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingTop: 24,
          paddingBottom: insets.bottom + 32,
        }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {!q ? (
          <>
            <Text className="font-inter-semibold text-xs uppercase tracking-widest text-muted">
              Recent
            </Text>
            <View className="mt-3 flex-row flex-wrap gap-2">
              {RECENT.map((r) => (
                <Pill key={r} label={r} active={false} onPress={() => submit(r)} />
              ))}
            </View>
          </>
        ) : (
          <>
            <Pressable onPress={() => submit(q)} className="border-b border-hairline py-4">
              <Text className="font-inter-bold text-base text-ink">See results for “{q}”</Text>
              <Text className="mt-1 font-inter text-sm text-muted">
                {suggestions.length} suggested events
              </Text>
            </Pressable>

            <Text className="mb-2 mt-6 font-inter-semibold text-xs uppercase tracking-widest text-muted">
              Events
            </Text>
            {suggestions.map((e) => (
              <Pressable
                key={e.id}
                onPress={() => submit(e.title)}
                className="flex-row items-center gap-4 border-b border-hairline py-3"
              >
                <Image
                  source={e.image}
                  style={{ width: 52, height: 52, borderRadius: 12 }}
                  contentFit="cover"
                />
                <View className="flex-1">
                  <Text className="font-inter-semibold text-base text-ink">{e.title}</Text>
                  <Text className="mt-1 font-inter text-sm text-muted">{e.venue}</Text>
                </View>
              </Pressable>
            ))}
          </>
        )}
      </ScrollView>
    </View>
  );
}