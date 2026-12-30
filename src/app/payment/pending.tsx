import { useEffect } from "react";
import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Clock, RefreshCw } from "lucide-react-native";
import { Button } from "../../components/Button";
import { goBack } from "../../lib/navigation";

// TEMPORARY: the bank confirmation arrives after a few seconds in testing
const CONFIRM_MS = 4000;

export default function Pending() {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    const timer = setTimeout(() => router.replace("/tickets/done"), CONFIRM_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }}>
      <Pressable
        onPress={() => goBack("/event/[id]")}
        className="ml-6 h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
      >
        <Text className="font-inter-bold text-lg text-ink">‹</Text>
      </Pressable>

      <View className="flex-1 items-center justify-center px-8">
        <View className="h-20 w-20 items-center justify-center rounded-3xl bg-[#FFF4DB]">
          <Clock size={34} color="#8A5A00" strokeWidth={2} />
        </View>
        <Text className="mt-8 text-center font-inter-bold text-3xl tracking-tight text-ink">
          Still confirming with your bank
        </Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          We haven’t heard back yet. This isn’t a failed payment, so please don’t pay again.
        </Text>
        <View className="mt-8 flex-row gap-3 rounded-2xl bg-[#FFF4DB] p-4">
          <RefreshCw size={18} color="#8A5A00" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-[#8A5A00]">
            <Text className="font-inter-bold">Checking automatically.</Text> We’ll tell you the moment we know.
          </Text>
        </View>
      </View>

      <View className="gap-3 px-6">
        <Button title="Go to my tickets" onPress={() => router.replace("/tickets/done")} />
        <Button title="Notify me when it’s done" variant="outline" onPress={() => {}} />
      </View>
    </View>
  );
}