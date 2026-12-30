import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import QRCode from "react-native-qrcode-svg";
import { WifiOff, X } from "lucide-react-native";
import { useOrders } from "../../lib/orders";

// TEMPORARY: replace with the signed-in user's name
const HOLDER_NAME = "Toheeb Wahab";

export default function TicketQR() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const orders = useOrders();
  const order = orders.find((o) => o.id === id);
  const [index, setIndex] = useState(0);

  if (!order) {
    return (
      <View
        className="flex-1 items-center justify-center bg-surface px-6"
        style={{ paddingTop: insets.top }}
      >
        <Text className="font-inter-semibold text-base text-ink">
          This ticket could not be found.
        </Text>
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="font-inter-semibold text-base text-brand">Go back</Text>
        </Pressable>
      </View>
    );
  }

  const total = order.quantity;
  const isLast = index >= total - 1;
  const ticketId = `${order.id}-${String(index + 1).padStart(2, "0")}`;

  return (
    <View
      className="flex-1 bg-surface"
      style={{
        paddingTop: insets.top + 12,
        paddingBottom: insets.bottom + 16,
        paddingHorizontal: 24,
      }}
    >
      {/* Header */}
      <View className="flex-row items-center justify-between">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <X size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">
          Ticket {index + 1} of {total}
        </Text>
        <View className="h-12 w-12" />
      </View>

      {/* Offline banner */}
      <View className="mt-5 flex-row items-center gap-3 rounded-2xl bg-lime/30 px-4 py-3">
        <WifiOff size={18} color="#3D5A00" strokeWidth={2} />
        <Text className="flex-1 font-inter text-sm text-[#3D5A00]">
          <Text className="font-inter-bold text-[#3D5A00]">Works offline.</Text>{" "}
          Screen brightness is up.
        </Text>
      </View>

      {/* Ticket card */}
      <View className="mt-6 items-center">
        <View
          className="w-full rounded-3xl bg-white px-6 pb-8 pt-6"
          style={{
            shadowColor: "#000",
            shadowOpacity: 0.08,
            shadowRadius: 16,
            elevation: 4,
          }}
        >
          <Text className="text-center font-inter-bold text-xl text-ink">
            {order.title}
          </Text>
          <Text className="mt-1 text-center font-inter text-sm text-muted">
            {order.time} · {order.ticketName}
          </Text>

          {/* Tear line with side notches */}
          <View className="mt-5 flex-row items-center">
            <View
              className="absolute -left-10 h-7 w-7 rounded-full bg-surface"
            />
            <View
              className="flex-1"
              style={{
                borderTopWidth: 2,
                borderTopColor: "#6A12DA",
                borderStyle: "dashed",
              }}
            />
            <View
              className="absolute -right-10 h-7 w-7 rounded-full bg-surface"
            />
          </View>

          {/* QR code */}
          <View className="mt-6 items-center">
            <QRCode
              value={`HAPPEN|${ticketId}`}
              size={240}
              color="#13111C"
              backgroundColor="#FFFFFF"
            />
          </View>

          <Text className="mt-6 text-center font-inter-bold text-lg text-ink">
            {HOLDER_NAME}
          </Text>
          <Text className="mt-1 text-center font-inter text-sm text-muted">
            Ticket ID {ticketId}
          </Text>
        </View>
      </View>

      {/* Footer */}
      <View className="mt-auto gap-3">
        <Text className="text-center font-inter text-sm text-muted">
          Show your ID if asked
        </Text>
        {isLast ? (
          <Pressable
            onPress={() => router.back()}
            className="h-14 items-center justify-center rounded-full bg-lime"
          >
            <Text className="font-inter-bold text-base text-ink">Done</Text>
          </Pressable>
        ) : (
          <Pressable
            onPress={() => setIndex((i) => i + 1)}
            className="h-14 items-center justify-center rounded-full bg-lime"
          >
            <Text className="font-inter-bold text-base text-ink">
              Next ticket
            </Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}