import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CheckCircle, ChevronLeft, TriangleAlert } from "lucide-react-native";
import { Button } from "../../../components/Button";
import { events } from "../../../lib/events";
import { useOrders } from "../../../lib/orders";

// TEMPORARY: the organiser's change is fixed until event updates come from your API
const CHANGE = {
  title: "Founders After Hours",
  meta: "Thu 19 Dec · The Hub, Yaba",
  oldTime: "18:30",
  newTime: "21:00",
  venue: "No change",
  tickets: "1 × Regular",
  refundUntil: "17 Dec",
};

export default function EventUpdate() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrders().find((o) => o.id === id);
  const image = events[0].image; // TEMPORARY: swap for the event's real photo

  const rows = [
    { label: "Start time", value: CHANGE.newTime, was: CHANGE.oldTime },
    { label: "Venue", value: CHANGE.venue },
    { label: "Your tickets", value: CHANGE.tickets },
  ];

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      {/* Header */}
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Event update</Text>
      </View>

      <ScrollView
        className="mt-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24, gap: 16 }}
      >
        {/* Organiser change banner */}
        <View className="flex-row items-start gap-3 rounded-2xl p-4" style={{ backgroundColor: "#FFF3D1" }}>
          <TriangleAlert size={18} color="#8A5A00" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5" style={{ color: "#8A5A00" }}>
            <Text className="font-inter-bold" style={{ color: "#8A5A00" }}>The organiser changed this event</Text> on Tue 10 Dec.
          </Text>
        </View>

        {/* Event summary */}
        <View className="flex-row items-center gap-3">
          <Image source={image} style={{ width: 56, height: 56, borderRadius: 12 }} contentFit="cover" />
          <View className="flex-1">
            <Text className="font-inter-bold text-base text-ink">{CHANGE.title}</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">{CHANGE.meta}</Text>
          </View>
        </View>

        {/* Changes */}
        <View className="rounded-3xl bg-card p-5">
          {rows.map((r, i) => (
            <View
              key={r.label}
              className={`flex-row items-center justify-between py-3 ${i < rows.length - 1 ? "border-b border-hairline" : ""}`}
            >
              <Text className="font-inter text-base text-muted">{r.label}</Text>
              <View className="flex-row items-center gap-2">
                {r.was ? (
                  <Text className="font-inter text-base text-muted line-through">{r.was}</Text>
                ) : null}
                <Text className="font-inter-bold text-base text-ink">{r.value}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Ticket still valid */}
        <View className="flex-row items-start gap-3 rounded-2xl bg-lime/30 p-4">
          <CheckCircle size={18} color="#3D5A00" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-[#3D5A00]">
            <Text className="font-inter-bold text-[#3D5A00]">Your ticket is still valid.</Text> Nothing to do if you can still make it.
          </Text>
        </View>

        <Text className="font-inter text-sm leading-5 text-muted">
          Can’t make the new time? You can ask for a refund until {CHANGE.refundUntil} under the organiser’s policy.
        </Text>
      </ScrollView>

      <View className="gap-3 px-6">
        <Button title="Keep my ticket" onPress={() => router.back()} />
        <Button
          title="Request a refund"
          variant="outline"
          onPress={() =>
            order
              ? router.push({ pathname: "/tickets/refund/[id]", params: { id: order.id } })
              : router.back()
          }
        />
      </View>
    </View>
  );
}