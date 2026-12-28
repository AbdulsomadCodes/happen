import { useState } from "react";
import { Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthHeader } from "../../components/AuthHeader";
import { Button } from "../../components/Button";
import { Chip } from "../../components/Chip";
import { onboarding } from "../../lib/session";

const INTERESTS = [
  "Music", "Nightlife", "Business", "Technology", "Food", "Sports",
  "Art", "Fashion", "Culture", "Comedy", "Wellness", "Workshops",
];

export default function Interests() {
  const insets = useSafeAreaInsets();
  const [picked, setPicked] = useState<string[]>(onboarding.interests);

  const toggle = (item: string) =>
    setPicked((p) => (p.includes(item) ? p.filter((x) => x !== item) : [...p, item]));

  const next = () => {
    onboarding.interests = picked;
    router.push("/(auth)/budget");
  };

  return (
    <View className="flex-1 bg-surface">
      <AuthHeader step={2} onSkip={next} />

      <View className="flex-1 px-6 pt-6">
        <Text className="font-inter-bold text-4xl leading-[44px] tracking-tight text-ink">
          What are you into?
        </Text>
        <Text className="mt-3 font-inter text-base leading-6 text-muted">
          Pick a few. Your feed starts here, and you can change these later.
        </Text>

        <View className="mt-7 flex-row flex-wrap gap-3">
          {INTERESTS.map((item) => (
            <Chip key={item} label={item} active={picked.includes(item)} onPress={() => toggle(item)} />
          ))}
        </View>
      </View>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Text className="mb-3 text-center font-inter text-sm text-muted">
          {picked.length ? `${picked.length} selected` : "Non selected"}
        </Text>
        <Button title="Continue" disabled={picked.length === 0} onPress={next} />
      </View>
    </View>
  );
}