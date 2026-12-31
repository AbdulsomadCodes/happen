import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Calendar, ChevronRight, Download, MessageSquare, RefreshCw, Upload, X } from "lucide-react-native";
import { useOrders } from "../../../lib/orders";

export default function OptionsSheet() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrders().find((o) => o.id === id);

  const close = () => router.back();

  const rows = [
    {
      key: "calendar",
      icon: Calendar,
      title: "Add to calendar",
      subtitle: null,
      arrow: false,
      onPress: () => {},
    },
    {
      key: "transfer",
      icon: Upload,
      title: "Transfer a ticket",
      subtitle: "Send one to a friend",
      arrow: true,
      onPress: () => router.replace({ pathname: "/tickets/transfer/[id]", params: { id: id ?? "" } }),
    },
    {
      key: "refund",
      icon: RefreshCw,
      title: "Request a refund",
      subtitle: "Open until 12 Dec",
      arrow: true,
      onPress: () => router.replace({ pathname: "/tickets/refund/[id]", params: { id: id ?? "" } }),
    },
    {
      key: "receipt",
      icon: Download,
      title: "Receipt",
      subtitle: "PDF for your records",
      arrow: false,
      onPress: () => {},
    },
    {
      key: "help",
      icon: MessageSquare,
      title: "Get help",
      subtitle: "Chat with HAPPEN support",
      arrow: true,
      onPress: () => {},
    },
  ];

  return (
    <View className="flex-1 justify-end">
      {/* Dimmed backdrop, tap to close */}
      <Pressable
        onPress={close}
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }}
      />

      <View
        className="rounded-t-[32px] bg-surface px-6 pt-3"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        {/* Grab handle */}
        <View className="mb-4 h-1 w-12 self-center rounded-full bg-line" />

        <View className="flex-row items-start justify-between">
          <View className="flex-1 pr-4">
            <Text className="font-inter-bold text-xl text-ink">{order?.title ?? "Your tickets"}</Text>
            <Text className="mt-1 font-inter text-sm text-muted">
              {order ? `${order.quantity} tickets · Order ${order.id}` : ""}
            </Text>
          </View>
          <Pressable
            onPress={close}
            className="h-10 w-10 items-center justify-center rounded-full bg-field"
          >
            <X size={18} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>

        <View className="mt-5">
          {rows.map((row, i) => {
            const Icon = row.icon;
            return (
              <Pressable
                key={row.key}
                onPress={row.onPress}
                className={`flex-row items-center gap-4 py-4 ${
                  i < rows.length - 1 ? "border-b border-hairline" : ""
                }`}
              >
                <Icon size={22} color="#13111C" strokeWidth={2} />
                <View className="flex-1">
                  <Text className="font-inter-semibold text-base text-ink">{row.title}</Text>
                  {row.subtitle ? (
                    <Text className="mt-0.5 font-inter text-sm text-muted">{row.subtitle}</Text>
                  ) : null}
                </View>
                {row.arrow ? <ChevronRight size={20} color="#13111C" strokeWidth={2} /> : null}
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={close} className="mt-4 items-center py-3">
          <Text className="font-inter-semibold text-base text-ink underline">Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
}