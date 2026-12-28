import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, MapPin, Search } from "lucide-react-native";
import { AuthHeader } from "../../components/AuthHeader";
import { Button } from "../../components/Button";
import { onboarding } from "../../lib/session";

const CITIES = [
  { name: "Lagos", country: "Nigeria" },
  { name: "Abuja", country: "Nigeria" },
  { name: "Accra", country: "Ghana" },
  { name: "Nairobi", country: "Kenya" },
  { name: "Johannesburg", country: "South Africa" },
  { name: "Kigali", country: "Rwanda" },
];

export default function City() {
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState(onboarding.city);
  const [query, setQuery] = useState("");

  const list = CITIES.filter((c) => c.name.toLowerCase().includes(query.trim().toLowerCase()));

  const onContinue = () => {
    onboarding.city = selected;
    router.push("/(auth)/interests");
  };

  return (
    <View className="flex-1 bg-surface">
      <AuthHeader title="Your city" />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 16, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="h-14 flex-row items-center gap-3 rounded-full bg-field px-5">
          <Search size={20} color="#5E5A74" strokeWidth={2} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cities"
            placeholderTextColor="#8E89A6"
            className="flex-1 font-inter text-base text-ink"
          />
        </View>

        <Text className="mb-2 mt-8 font-inter-semibold text-xs uppercase tracking-widest text-muted">
          Where HAPPEN is live
        </Text>

        {list.map((c) => {
          const on = c.name === selected;
          return (
            <Pressable
              key={c.name}
              onPress={() => setSelected(c.name)}
              className="flex-row items-center gap-4 border-b border-hairline py-4"
            >
              <View
                className={`h-14 w-14 items-center justify-center rounded-2xl ${
                  on ? "bg-lime" : "bg-field"
                }`}
              >
                <MapPin size={22} color="#13111C" strokeWidth={2} />
              </View>
              <View className="flex-1">
                <Text className="font-inter-semibold text-lg text-ink">{c.name}</Text>
                <Text className="mt-0.5 font-inter text-sm text-muted">{c.country}</Text>
              </View>
              {on ? <Check size={22} color="#6A12DA" strokeWidth={2.5} /> : null}
            </Pressable>
          );
        })}
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button title={`Continue with ${selected}`} onPress={onContinue} />
      </View>
    </View>
  );
}