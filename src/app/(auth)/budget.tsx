import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthHeader } from "../../components/AuthHeader";
import { Button } from "../../components/Button";
import { Chip } from "../../components/Chip";
import { onboarding } from "../../lib/session";

const BUDGETS = ["Free", "Under ₦20k", "Any"];
const DAYS = ["Weeknights", "Weekends", "Last minute"];

export default function Budget() {
  const insets = useSafeAreaInsets();
  const [budget, setBudget] = useState<string | null>(onboarding.budget);
  const [days, setDays] = useState<string[]>(onboarding.days);

  const toggleDay = (d: string) =>
    setDays((list) => (list.includes(d) ? list.filter((x) => x !== d) : [...list, d]));

  const finish = () => {
    onboarding.budget = budget ?? "Any";
    onboarding.days = days;
    router.replace("/discover");
  };

  const ready = !!budget && days.length > 0;

  return (
    <View className="flex-1 bg-surface">
      <AuthHeader step={3} onSkip={finish} />

      <View className="flex-1 px-6 pt-6">
        <Text className="font-inter-bold text-4xl leading-[44px] tracking-tight text-ink">
          Make it yours
        </Text>
        <Text className="mt-3 font-inter text-base leading-6 text-muted">
          Two quick choices so we show the right events first.
        </Text>

        <Text className="mb-3 mt-8 font-inter-semibold text-base text-ink">Usual budget</Text>
        <View className="flex-row rounded-full bg-field p-1">
          {BUDGETS.map((b) => {
            const on = budget === b;
            return (
              <Pressable
                key={b}
                onPress={() => setBudget(b)}
                className={`h-12 flex-1 items-center justify-center rounded-full ${
                  on ? "bg-lime" : ""
                }`}
              >
                <Text className={`font-inter-semibold text-base ${on ? "text-ink" : "text-muted"}`}>
                  {b}
                </Text>
              </Pressable>
            );
          })}
        </View>
        <Text className="mt-3 font-inter text-sm text-muted">
          Prices show in naira (₦), fees included.
        </Text>

        <Text className="mb-3 mt-8 font-inter-semibold text-base text-ink">When do you go out?</Text>
        <View className="flex-row flex-wrap gap-3">
          {DAYS.map((d) => (
            <Chip key={d} label={d} active={days.includes(d)} onPress={() => toggleDay(d)} />
          ))}
        </View>
      </View>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button title="Show me events" disabled={!ready} onPress={finish} />
      </View>
    </View>
  );
}