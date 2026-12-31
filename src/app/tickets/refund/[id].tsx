import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, ShieldCheck } from "lucide-react-native";
import { useOrders } from "../../../lib/orders";
import { SERVICE_FEE } from "../../../lib/tickets";

const REASONS = ["I can’t make it anymore", "Bought the wrong tickets", "Something else"];

const naira = (n: number) => `₦${n.toLocaleString()}`;

export default function RequestRefund() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrders().find((o) => o.id === id);
  const [reason, setReason] = useState<string | null>(null);

  if (!order) {
    return (
      <View className="flex-1 items-center justify-center bg-surface px-6" style={{ paddingTop: insets.top }}>
        <Text className="font-inter-semibold text-base text-ink">This order could not be found.</Text>
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="font-inter-semibold text-base text-brand">Go back</Text>
        </Pressable>
      </View>
    );
  }

  // The order total includes the service fee per ticket, so split it back out
  const fee = SERVICE_FEE * order.quantity;
  const subtotal = order.total - fee;
  const refund = order.total;

  const submit = () => {
    if (!reason) return;
    router.replace({
      pathname: "/tickets/refund/done",
      params: {
        id: order.id,
        amount: String(refund),
        ref: `RF-${order.id.slice(-8)}`,
      },
    });
  };

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      {/* Header */}
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Request a refund</Text>
      </View>

      <ScrollView
        className="mt-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
      >
        {/* Event summary */}
        <View className="flex-row items-center gap-3">
          <Image source={order.image} style={{ width: 52, height: 52, borderRadius: 12 }} contentFit="cover" />
          <View>
            <Text className="font-inter-bold text-base text-ink">{order.title}</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">
              {order.time} · {order.quantity} × {order.ticketName}
            </Text>
          </View>
        </View>

        <Text className="mt-6 font-inter-semibold text-sm text-ink">Why are you cancelling?</Text>
        <View className="mt-3 gap-3">
          {REASONS.map((r) => {
            const active = reason === r;
            return (
              <Pressable
                key={r}
                onPress={() => setReason(r)}
                className={`flex-row items-center justify-between rounded-2xl border-2 bg-white px-5 py-4 ${
                  active ? "border-brand" : "border-line"
                }`}
              >
                <Text className="font-inter-bold text-base text-ink">{r}</Text>
                <View
                  className={`h-6 w-6 items-center justify-center rounded-full border-2 ${
                    active ? "border-brand" : "border-line"
                  }`}
                >
                  {active ? <View className="h-3 w-3 rounded-full bg-brand" /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        {/* Breakdown */}
        <View className="mt-6 rounded-3xl bg-field p-5">
          <View className="flex-row justify-between">
            <Text className="font-inter text-base text-muted">
              {order.quantity} × {order.ticketName}
            </Text>
            <Text className="font-inter text-base text-ink">{naira(subtotal)}</Text>
          </View>
          <View className="mt-3 flex-row justify-between">
            <Text className="font-inter text-base text-muted">Service fee</Text>
            <Text className="font-inter text-base text-ink">{naira(fee)}</Text>
          </View>
          <View
            className="my-4"
            style={{ borderTopWidth: 1, borderTopColor: "#8E89A6", borderStyle: "dashed" }}
          />
          <View className="flex-row items-center justify-between">
            <Text className="font-inter-semibold text-base text-ink">You get back</Text>
            <Text className="font-inter-bold text-2xl text-ink">{naira(refund)}</Text>
          </View>
        </View>

        {/* Policy note. TEMPORARY: replace with the organiser's real policy date */}
        <View className="mt-4 flex-row items-start gap-3 rounded-2xl bg-[#F3EEFD] p-4">
          <ShieldCheck size={18} color="#6A12DA" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-brand">
            Full refund under the organiser’s policy, open until 12 Dec. Back to Visa ending 4417 in 3–5 working days.
          </Text>
        </View>
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Pressable
          onPress={submit}
          disabled={!reason}
          className={`h-14 items-center justify-center rounded-full ${reason ? "bg-lime" : "bg-field"}`}
        >
          <Text className={`font-inter-bold text-base ${reason ? "text-ink" : "text-muted"}`}>
            Request refund
          </Text>
        </Pressable>
      </View>
    </View>
  );
}