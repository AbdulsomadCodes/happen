import { useState } from "react";
import { Linking, Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, ChevronRight, MapPin, Search } from "lucide-react-native";
import { setCity, useCity } from "../lib/city";

// TEMPORARY: the city list is fixed until it comes from your API
const CITIES = [
  { name: "Lagos", country: "Nigeria" },
  { name: "Abuja", country: "Nigeria" },
  { name: "Accra", country: "Ghana" },
  { name: "Nairobi", country: "Kenya" },
];

export default function YourCity() {
  const insets = useSafeAreaInsets();
  const current = useCity();
  const [query, setQuery] = useState("");

  const list = CITIES.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  const choose = (name: string) => {
    setCity(name);
    router.back();
  };

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Your city</Text>
      </View>

      <ScrollView
        className="mt-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
      >
        <View className="flex-row items-start gap-3 rounded-2xl bg-tint p-4">
          <MapPin size={18} color="#6A12DA" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-brand">
            <Text className="font-inter-bold text-brand">Location is off.</Text> Choose your city and we’ll show what’s on there.
          </Text>
        </View>

        <View className="mt-4 flex-row items-center gap-3 rounded-full bg-field px-5 py-4">
          <Search size={20} color="#5E5A74" strokeWidth={2} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cities"
            placeholderTextColor="#5E5A74"
            className="flex-1 font-inter text-base text-ink"
          />
        </View>

        <View className="mt-4">
          {list.map((c, i) => (
            <Pressable
              key={c.name}
              onPress={() => choose(c.name)}
              className={`flex-row items-center justify-between py-4 ${i < list.length - 1 ? "border-b border-hairline" : ""}`}
            >
              <View>
                <Text className="font-inter-bold text-base text-ink">{c.name}</Text>
                <Text className="mt-0.5 font-inter text-sm text-muted">{c.country}</Text>
              </View>
              {current === c.name ? (
                <Text className="font-inter-bold text-sm text-brand">Current</Text>
              ) : (
                <ChevronRight size={20} color="#13111C" strokeWidth={2} />
              )}
            </Pressable>
          ))}
        </View>

        <Pressable onPress={() => Linking.openSettings()} className="mt-6 items-center py-2">
          <Text className="font-inter text-sm text-muted underline">Turn on location in phone settings</Text>
        </Pressable>
      </ScrollView>
    </View>
  );
}