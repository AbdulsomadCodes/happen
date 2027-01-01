import { ReactNode } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertTriangle, ChevronLeft, Clock, Heart, Moon, Sun, Ticket } from "lucide-react-native";
import { getPerson } from "../lib/people";
import { useOrders } from "../lib/orders";
import { toggleTheme, useIsDark } from "../lib/theme";

type Part = { t: string; b?: boolean };

type Note = {
  id: string;
  icon: ReactNode;
  parts: Part[];
  time: string;
  unread?: boolean;
  onPress: () => void;
};

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const dark = useIsDark();
  const orders = useOrders();

  // Find an order by the start of its title. Falls back to the first order.
  const orderIdFor = (title: string) =>
    orders.find((o) => o.title.startsWith(title))?.id ?? orders[0]?.id;

  const openOrder = (title: string) => {
    const id = orderIdFor(title);
    if (id) router.push({ pathname: "/tickets/order/[id]", params: { id } });
    else router.push("/tickets");
  };

  const openUpdate = (title: string) => {
    const id = orderIdFor(title);
    if (id) router.push({ pathname: "/tickets/update/[id]", params: { id } });
    else router.push("/tickets");
  };

  const openChat = (personId: string) =>
    router.push({ pathname: "/social/chat/[id]", params: { id: personId } });

  const today: Note[] = [
    {
      id: "n1",
      icon: (
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-lime">
          <Clock size={22} color="#0B0812" strokeWidth={2} />
        </View>
      ),
      parts: [
        { t: "Jazz & Blues Night", b: true },
        { t: " starts in 3 hours. Your tickets are saved offline." },
      ],
      time: "2h",
      unread: true,
      onPress: () => openOrder("Jazz & Blues Night"),
    },
    {
      id: "n2",
      icon: (() => {
        const p = getPerson("kemi");
        return p ? (
          <View className="rounded-full border-2 border-lime p-[1px]">
            <Image source={p.photo} style={{ width: 44, height: 44, borderRadius: 22 }} contentFit="cover" />
          </View>
        ) : null;
      })(),
      parts: [
        { t: "Kemi M.", b: true },
        { t: " accepted your request. Say hello before the event." },
      ],
      time: "4h",
      unread: true,
      onPress: () => openChat("kemi"),
    },
  ];

  const thisWeek: Note[] = [
    {
      id: "n3",
      icon: (
        <View className="h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "#FFF3D1" }}>
          <AlertTriangle size={22} color="#8A5A00" strokeWidth={2} />
        </View>
      ),
      parts: [
        { t: "Founders After Hours", b: true },
        { t: " has changed: new start time 21:00." },
      ],
      time: "Tue",
      onPress: () => openUpdate("Founders After Hours"),
    },
    {
      id: "n4",
      icon: (
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-field">
          <Ticket size={22} color={dark ? "#F7F5FB" : "#13111C"} strokeWidth={2} />
        </View>
      ),
      parts: [
        { t: "Payment confirmed: 2 tickets for " },
        { t: "Afrobeats on the Roof", b: true },
        { t: "." },
      ],
      time: "Mon",
      onPress: () => openOrder("Afrobeats on the Roof"),
    },
    {
      id: "n5",
      icon: (
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-tint">
          <Heart size={22} color="#6A12DA" strokeWidth={2} />
        </View>
      ),
      parts: [
        { t: "Tickets for " },
        { t: "Laugh Out Lagos", b: true },
        { t: ", which you saved, are on sale now." },
      ],
      time: "Mon",
      onPress: () => router.push("/saved"),
    },
  ];

  const renderRow = (n: Note) => (
    <View key={n.id} className="border-b border-hairline">
      <Pressable onPress={n.onPress} className="flex-row items-center gap-4 py-4">
        {n.icon}
        <Text className="flex-1 font-inter text-base leading-6 text-ink">
          {n.parts.map((p, i) => (
            <Text key={i} className={p.b ? "font-inter-bold text-ink" : "font-inter text-ink"}>
              {p.t}
            </Text>
          ))}
        </Text>
        <View className="items-end gap-2">
          <Text className="font-inter text-xs text-muted">{n.time}</Text>
          {n.unread ? <View className="h-2.5 w-2.5 rounded-full bg-brand" /> : null}
        </View>
      </Pressable>
    </View>
  );

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color={dark ? "#F7F5FB" : "#13111C"} strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Notifications</Text>
        <Pressable
          onPress={toggleTheme}
          className="absolute right-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          {dark ? (
            <Sun size={22} color="#F7F5FB" strokeWidth={2} />
          ) : (
            <Moon size={22} color="#13111C" strokeWidth={2} />
          )}
        </Pressable>
      </View>

      <ScrollView
        className="mt-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
      >
        <Text className="font-inter-semibold text-xs uppercase tracking-widest text-muted">Today</Text>
        {today.map(renderRow)}

        <Text className="mt-6 font-inter-semibold text-xs uppercase tracking-widest text-muted">This week</Text>
        {thisWeek.map(renderRow)}
      </ScrollView>
    </View>
  );
}