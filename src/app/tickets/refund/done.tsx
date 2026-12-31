import { Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check } from "lucide-react-native";
import { Button } from "../../../components/Button";

export default function RefundDone() {
  const insets = useSafeAreaInsets();
  const { amount, ref } = useLocalSearchParams<{ amount: string; ref: string }>();
  const naira = `₦${Number(amount ?? 0).toLocaleString()}`;

  // Expected date: 7 days from now. TEMPORARY: the real date should come from the refund provider
  const expected = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}>
      <View className="flex-1 items-center justify-center px-8">
        <View className="h-20 w-20 items-center justify-center rounded-3xl bg-lime/30">
          <Check size={32} color="#3D5A00" strokeWidth={2.5} />
        </View>

        <Text className="mt-6 text-center font-inter-bold text-3xl tracking-tight text-ink">
          Refund on its way
        </Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          {naira} is going back to Visa ending 4417. Banks usually take 3–5 working days. Your tickets are cancelled.
        </Text>

        <View className="mt-8 w-full rounded-2xl bg-field p-5">
          <View className="flex-row justify-between">
            <Text className="font-inter text-base text-muted">Reference</Text>
            <Text className="font-inter-semibold text-base text-ink">{ref}</Text>
          </View>
          <View className="mt-4 flex-row justify-between">
            <Text className="font-inter text-base text-muted">Expected by</Text>
            <Text className="font-inter-semibold text-base text-ink">{expected}</Text>
          </View>
        </View>
      </View>

      <View className="px-6">
        <Button title="Done" onPress={() => router.replace("/tickets")} />
      </View>
    </View>
  );
}