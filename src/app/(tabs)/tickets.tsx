import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Download, MoreHorizontal } from "lucide-react-native";
import { useOrders } from "../../lib/orders";
import { TicketHeroCard } from "../../components/TicketHeroCard";

type Order = ReturnType<typeof useOrders>[number];
type Tab = "upcoming" | "past";

export default function TicketsTab() {
  const insets = useSafeAreaInsets();
  const orders = useOrders();
  const [tab, setTab] = useState<Tab>("upcoming");

  // TEMPORARY: past orders need an event date to sort by. Until then, Past is empty.
  const list = tab === "upcoming" ? orders : [];
  const [hero, ...later] = list;

  const openQR = (order: Order) =>
    router.push({ pathname: "/tickets/qr", params: { id: order.id } });

  const openDetail = (order: Order) =>
    router.push({ pathname: "/tickets/order/[id]", params: { id: order.id } });

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 140,
        }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <Text className="font-inter-bold text-4xl tracking-tight text-ink">
            Tickets
          </Text>
          <Pressable
            onPress={() => {}}
            className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
          >
            <MoreHorizontal size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>

        {/* Upcoming / Past switch */}
        <View className="mt-6 flex-row rounded-full bg-field p-1">
          {(["upcoming", "past"] as Tab[]).map((t) => {
            const active = tab === t;
            return (
              <Pressable
                key={t}
                onPress={() => setTab(t)}
                className={`h-12 flex-1 items-center justify-center rounded-full ${
                  active ? "bg-lime" : ""
                }`}
              >
                <Text
                  className={`font-inter-semibold text-base ${
                    active ? "text-ink" : "text-muted"
                  }`}
                >
                  {t === "upcoming" ? "Upcoming" : "Past"}
                </Text>
              </Pressable>
            );
          })}
        </View>

        {!hero ? (
          <View className="mt-16 items-center">
            <Text className="font-inter-bold text-lg text-ink">
              {tab === "upcoming" ? "No tickets yet" : "No past tickets"}
            </Text>
            <Text className="mt-2 text-center font-inter text-sm text-muted">
              {tab === "upcoming"
                ? "Tickets you buy show up here, ready to open offline."
                : "Events you attended will appear here."}
            </Text>
          </View>
        ) : (
          <>
            {/* Hero ticket */}
            <TicketHeroCard
              title={hero.title}
              time={hero.time}
              venue={hero.venue}
              quantity={hero.quantity}
              ticketName={hero.ticketName}
              startsAt={(hero as { startsAt?: string }).startsAt}
              onShowQR={() => openQR(hero)}
              onOpenDetail={() => openDetail(hero)}
            />

            {/* Later */}
            {later.length > 0 && (
              <>
                <Text className="mt-8 font-inter-bold text-2xl text-ink">
                  Later
                </Text>
                <View className="mt-4 gap-3">
                  {later.map((order) => (
                    <Pressable
                      key={order.id}
                      onPress={() => openDetail(order)}
                      className="flex-row items-center gap-4 rounded-3xl bg-white p-3"
                    >
                      <Image
                        source={order.image}
                        style={{ width: 80, height: 80, borderRadius: 16 }}
                        contentFit="cover"
                      />
                      <View className="flex-1">
                        <Text
                          className="font-inter-bold text-base text-ink"
                          numberOfLines={2}
                        >
                          {order.title}
                        </Text>
                        <Text className="mt-1 font-inter text-sm text-muted">
                          {order.time} · {order.quantity} × {order.ticketName}
                        </Text>
                        <View className="mt-2 flex-row items-center gap-1 self-start rounded-lg bg-lime/30 px-2.5 py-1">
                          <Download size={12} color="#3D5A00" strokeWidth={2.5} />
                          <Text className="font-inter-semibold text-xs text-[#3D5A00]">
                            Saved offline
                          </Text>
                        </View>
                      </View>
                    </Pressable>
                  ))}
                </View>
              </>
            )}
          </>
        )}
      </ScrollView>
    </View>
  );
}