import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { X } from "lucide-react-native";
import { Button } from "../../../components/Button";
import { Radio } from "../../../components/Radio";
import { EVENT_INFO } from "../../../lib/people";

type Visibility = "everyone" | "connections" | "none";

const OPTIONS: { key: Visibility; title: string; subtitle: string }[] = [
  {
    key: "everyone",
    title: "Everyone going",
    subtitle: "Your photo, first name and shared interests",
  },
  {
    key: "connections",
    title: "Only my connections",
    subtitle: "Kemi and Kwame", // TEMPORARY: build from your connections store
  },
  {
    key: "none",
    title: "No one",
    subtitle: "You won’t appear in Who’s going",
  },
];

export default function VisibilitySheet() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = EVENT_INFO[(id as keyof typeof EVENT_INFO) ?? "afro"] ?? EVENT_INFO.afro;
  const [choice, setChoice] = useState<Visibility>("everyone");

  const close = () => router.back();

  const save = () => {
    // TEMPORARY: save the choice to your privacy store or API here
    router.back();
  };

  return (
    <View className="flex-1 justify-end">
      <Pressable
        onPress={close}
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }}
      />

      <View
        className="rounded-t-[32px] bg-surface px-6 pt-3"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        <View className="mb-4 h-1 w-12 self-center rounded-full bg-line" />

        <View className="flex-row items-start justify-between">
          <Text className="flex-1 pr-4 font-inter-bold text-2xl text-ink">
            Who sees you at this event?
          </Text>
          <Pressable
            onPress={close}
            className="h-10 w-10 items-center justify-center rounded-full bg-field"
          >
            <X size={18} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>
        <Text className="mt-2 font-inter text-sm text-muted">
          {event.title} · only for this event
        </Text>

        <View className="mt-5 gap-3">
          {OPTIONS.map((o) => {
            const active = choice === o.key;
            return (
              <Pressable
                key={o.key}
                onPress={() => setChoice(o.key)}
                className={`flex-row items-center justify-between rounded-2xl border-2 bg-white px-5 py-4 ${
                  active ? "border-brand" : "border-line"
                }`}
              >
                <View className="flex-1 pr-3">
                  <Text className="font-inter-bold text-base text-ink">{o.title}</Text>
                  <Text className="mt-0.5 font-inter text-sm text-muted">{o.subtitle}</Text>
                </View>
                <Radio active={active} />
              </Pressable>
            );
          })}
        </View>

        <View className="mt-6">
          <Button title="Save" onPress={save} />
        </View>
      </View>
    </View>
  );
}