import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, X } from "lucide-react-native";
import { Button } from "../../../components/Button";
import { useOrders } from "../../../lib/orders";

// TEMPORARY: check-in time and gate come from the scanner once it's connected
export default function CheckedIn() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrders().find((o) => o.id === id);
  const community = order?.eventId === "afrobeats-roof" ? "afro" : "jazz";

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      <View className="flex-row items-center justify-between px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <X size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Ticket 1 of {order?.quantity ?? 1}</Text>
        <View className="w-12" />
      </View>

      <View className="mt-6 items-center px-6">
        <Text className="font-inter-bold text-2xl text-ink">{order?.title ?? "Jazz & Blues Night"}</Text>
        <Text className="mt-1 font-inter text-sm text-muted">
          {order ? `${order.time} · ${order.ticketName}` : "Fri 13 Dec · Regular"} · Toheeb Wahab
        </Text>
      </View>

      <View className="flex-1 items-center justify-center">
        <View className="h-[340px] w-[300px] items-center justify-center rounded-[40px] bg-lime">
          <View className="h-36 w-36 items-center justify-center rounded-full bg-night">
            <Check size={64} color="#AEE81A" strokeWidth={3} />
          </View>
          <Text className="mt-6 font-inter-bold text-4xl tracking-tight text-night">Checked in</Text>
          <Text className="mt-2 font-inter-bold text-lg text-night">20:14 · Gate A</Text>
        </View>
        <Text className="mt-8 px-8 text-center font-inter text-base leading-6 text-muted">
          Enjoy the night. Your event community is open.
        </Text>
      </View>

      <View className="px-6">
        <Button
          title="Open event community"
          variant="outline"
          onPress={() => router.push({ pathname: "/social/community/[id]", params: { id: community } })}
        />
      </View>
    </View>
  );
}