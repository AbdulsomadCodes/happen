import { Text, View } from "react-native";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { AlertTriangle } from "lucide-react-native";
import { SubScreen } from "../../../components/SubScreen";
import { Button } from "../../../components/Button";
import { useOrders } from "../../../lib/orders";
import { events } from "../../../lib/events";

// TEMPORARY: the refund amount and date are fixed until the refunds API exists
const REFUND = { amount: "₦8,375", to: "Visa ending 4417", expected: "Fri 27 Dec" };

export default function CancelledTicket() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrders().find((o) => o.id === id);
  const image = order?.image ?? events[0].image;

  return (
    <SubScreen
      title="Your tickets"
      footer={<Button title="Contact support" variant="outline" onPress={() => {}} />}
    >
      <View className="overflow-hidden rounded-3xl bg-card">
        <Image source={image} style={{ width: "100%", height: 160 }} contentFit="cover" />
        <View className="p-5">
          <View className="self-start flex-row items-center gap-1.5 rounded-lg px-2.5 py-1" style={{ backgroundColor: "#FDE3E1" }}>
            <AlertTriangle size={12} color="#C62828" strokeWidth={2.5} />
            <Text className="font-inter-bold text-xs" style={{ color: "#C62828" }}>Cancelled</Text>
          </View>
          <Text className="mt-3 font-inter-bold text-2xl text-ink">{order?.title ?? "Laugh Out Lagos"}</Text>
          <Text className="mt-1 font-inter text-sm text-muted">
            {order ? `${order.time} · ${order.quantity} × ${order.ticketName}` : "Sat 21 Dec · Eko Hall · 1 × Regular"}
          </Text>
        </View>
      </View>

      <View className="mt-4 flex-row items-start gap-3 rounded-2xl p-4" style={{ backgroundColor: "#FDE3E1" }}>
        <AlertTriangle size={18} color="#C62828" strokeWidth={2} />
        <Text className="flex-1 font-inter text-sm leading-5" style={{ color: "#C62828" }}>
          <Text className="font-inter-bold" style={{ color: "#C62828" }}>This ticket isn’t valid:</Text> the organiser cancelled the event.
        </Text>
      </View>

      <View className="mt-4 gap-4 rounded-3xl bg-field p-5">
        {[
          { label: "Refund", value: REFUND.amount },
          { label: "To", value: REFUND.to },
          { label: "Expected by", value: REFUND.expected },
        ].map((r) => (
          <View key={r.label} className="flex-row items-center justify-between">
            <Text className="font-inter text-base text-muted">{r.label}</Text>
            <Text className="font-inter-semibold text-base text-ink">{r.value}</Text>
          </View>
        ))}
      </View>
    </SubScreen>
  );
}