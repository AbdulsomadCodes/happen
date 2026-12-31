import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Download, MoreHorizontal, QrCode, ShieldCheck } from "lucide-react-native";
import { useOrders } from "../../../lib/orders";

const shadow = { shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 16, elevation: 4 };

export default function OrderDetail() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const orders = useOrders();
  const order = orders.find((o) => o.id === id);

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

  const openQR = () => router.push({ pathname: "/tickets/qr", params: { id: order.id } });
  const openOptions = () => router.push({ pathname: "/tickets/options/[id]", params: { id: order.id } });

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Your tickets</Text>
        <Pressable
          onPress={openOptions}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <MoreHorizontal size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      <ScrollView
        className="mt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 120 }}
      >
        {/* Event card */}
        <View className="overflow-hidden rounded-3xl bg-white" style={shadow}>
          <Image source={order.image} style={{ width: "100%", height: 200 }} contentFit="cover" />
          <View className="p-5">
            <Text className="font-inter-semibold text-xs tracking-wider text-[#3D5A00]">{order.time}</Text>
            <Text className="mt-2 font-inter-bold text-2xl text-ink">{order.title}</Text>

            <View className="mt-4 flex-row flex-wrap">
              <View className="w-1/2 pb-3">
                <Text className="font-inter text-xs text-muted">Doors</Text>
                <Text className="mt-1 font-inter-bold text-sm text-ink">{order.time}</Text>
              </View>
              <View className="w-1/2 pb-3">
                <Text className="font-inter text-xs text-muted">Tickets</Text>
                <Text className="mt-1 font-inter-bold text-sm text-ink">
                  {order.quantity} × {order.ticketName}
                </Text>
              </View>
              <View className="w-1/2">
                <Text className="font-inter text-xs text-muted">Venue</Text>
                <Text className="mt-1 font-inter-bold text-sm text-ink">{order.venue}</Text>
              </View>
              <View className="w-1/2">
                <Text className="font-inter text-xs text-muted">Order</Text>
                <Text className="mt-1 font-inter-bold text-sm text-ink">{order.id}</Text>
              </View>
            </View>

            {/* Tear line */}
            <View
              className="mt-2"
              style={{ borderTopWidth: 2, borderTopColor: "#6A12DA", borderStyle: "dashed" }}
            />

            <View className="mt-4 flex-row items-center justify-between">
              <View className="flex-row items-center gap-1 rounded-lg bg-lime/30 px-2.5 py-1">
                <Download size={12} color="#3D5A00" strokeWidth={2.5} />
                <Text className="font-inter-semibold text-xs text-[#3D5A00]">Saved offline</Text>
              </View>
              <Text className="font-inter-semibold text-sm text-brand">Directions</Text>
            </View>
          </View>
        </View>

        {/* Event details and who's going */}
        <View className="mt-4 flex-row gap-3">
          <Pressable
            onPress={() => {}}
            className="h-14 flex-1 items-center justify-center rounded-full border-2 border-line"
          >
            <Text className="font-inter-semibold text-base text-ink">Event details</Text>
          </Pressable>
          <Pressable
            onPress={() => {}}
            className="h-14 flex-1 items-center justify-center rounded-full border-2 border-line"
          >
            <Text className="font-inter-semibold text-base text-ink">Who’s going</Text>
          </Pressable>
        </View>

        {/* Help row */}
        <Pressable onPress={openOptions} className="mt-5 flex-row items-center justify-center gap-2">
          <ShieldCheck size={16} color="#6A12DA" strokeWidth={2} />
          <Text className="font-inter text-sm text-muted">Transfer, refund or get help</Text>
        </Pressable>
      </ScrollView>

      {/* Bottom bar */}
      <View
        className="absolute left-4 right-4 flex-row items-center justify-between rounded-3xl bg-night px-5 py-4"
        style={{ bottom: insets.bottom + 16 }}
      >
        <View>
          <Text className="font-inter-bold text-lg text-white">
            {order.quantity} {order.quantity === 1 ? "ticket" : "tickets"}
          </Text>
          <Text className="font-inter text-xs text-[#CFC6E6]">Works without internet</Text>
        </View>
        <Pressable onPress={openQR} className="h-14 flex-row items-center gap-2 rounded-full bg-lime px-5">
          <QrCode size={20} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-bold text-base text-ink">Show QR</Text>
        </Pressable>
      </View>
    </View>
  );
}