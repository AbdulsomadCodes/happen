import { Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertTriangle, ChevronLeft } from "lucide-react-native";
import { Button } from "../components/Button";
import { Pressable } from "react-native";

export default function EventUnavailable() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      <View className="px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <View className="h-20 w-20 items-center justify-center rounded-3xl" style={{ backgroundColor: "#FDE3E1" }}>
          <AlertTriangle size={28} color="#C62828" strokeWidth={2} />
        </View>
        <Text className="mt-6 text-center font-inter-bold text-2xl text-ink">This event is no longer available</Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          The organiser removed it. If you had tickets, your refund details are in Tickets.
        </Text>
      </View>

      <View className="gap-3 px-6">
        <Button title="See similar events" onPress={() => router.push("/search")} />
        <Button title="Go to my tickets" variant="outline" onPress={() => router.replace("/tickets")} />
      </View>
    </View>
  );
}