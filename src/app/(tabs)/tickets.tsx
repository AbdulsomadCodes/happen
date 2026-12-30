import { Image as RNImage, Text, View, ScrollView } from "react-native";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import QRCode from "react-native-qrcode-svg";
import { useOrders, type Order } from "../../lib/orders";

export default function Tickets() {
  const insets = useSafeAreaInsets();
  const orders = useOrders();

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 120,
        }}
      >
        <Text className="font-inter-bold text-3xl tracking-tight text-ink">Tickets</Text>

        {orders.length === 0 ? (
          <Text className="mt-6 text-center font-inter text-base text-muted">
            No tickets yet. Buy one from an event and it will show here.
          </Text>
        ) : (
          <View className="mt-6 gap-5">
            {orders.map((o) => (
              <OrderCard key={o.id} order={o} />
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function OrderCard({ order }: { order: Order }) {
  const ticketNumbers = Array.from({ length: order.quantity }, (_, i) => i + 1);

  return (
    <View className="overflow-hidden rounded-3xl bg-white">
      <View className="flex-row items-center gap-4 p-5">
        <Image source={order.image} style={{ width: 56, height: 56, borderRadius: 14 }} contentFit="cover" />
        <View className="flex-1">
          <Text className="font-inter-bold text-base text-ink">{order.title}</Text>
          <Text className="mt-1 font-inter text-sm text-muted">
            {order.time} · {order.venue}
          </Text>
        </View>
      </View>

      <View className="mx-5 border-t border-dashed border-line" />

      <View className="p-5">
        <Text className="font-inter-semibold text-sm text-muted">
          {order.quantity} × {order.ticketName} · {order.id}
        </Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-4" contentContainerStyle={{ gap: 16 }}>
          {ticketNumbers.map((n) => (
            <View key={n} className="items-center rounded-2xl border border-hairline p-4">
              <QRCode value={`${order.id}-${n}`} size={120} />
              <Text className="mt-3 font-inter-semibold text-xs text-muted">
                Ticket {n} of {order.quantity}
              </Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}