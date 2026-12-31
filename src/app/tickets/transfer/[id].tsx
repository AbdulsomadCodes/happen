import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Search, ShieldCheck, Ticket } from "lucide-react-native";
import { Button } from "../../../components/Button";
import { useOrders } from "../../../lib/orders";

// TEMPORARY: replace with real connections from your contacts API
const PEOPLE = [
  { id: "kemi", name: "Kemi M.", status: "Connected · also going", image: require("../../../../assets/images/avatar-ada.png") },
  { id: "kwame", name: "Kwame A.", status: "Connected", image: require("../../../../assets/images/avatar-tunde.png") },
];

export default function TransferTicket() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const order = useOrders().find((o) => o.id === id);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<string | null>("kemi");

  const people = PEOPLE.filter((p) => p.name.toLowerCase().includes(query.toLowerCase()));
  const chosen = PEOPLE.find((p) => p.id === selected);
  const ticketNo = order?.quantity ?? 1;

  const send = () => {
    if (!chosen) return;
    router.replace({
      pathname: "/tickets/transfer/sent",
      params: { id: id ?? "", name: chosen.name.split(" ")[0] },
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
        <Text className="font-inter-bold text-lg text-ink">Transfer a ticket</Text>
      </View>

      <ScrollView
        className="mt-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
      >
        <Text className="font-inter-bold text-4xl tracking-tight text-ink">Who’s it for?</Text>
        <Text className="mt-2 font-inter text-base text-muted">
          {order ? `${order.title} · ${order.time}` : ""}
        </Text>

        <Text className="mt-6 font-inter-semibold text-base text-ink">Ticket</Text>
        <View className="mt-2 flex-row items-center gap-4 rounded-3xl border-2 border-brand bg-[#F3EEFD] p-4">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-white">
            <Ticket size={22} color="#13111C" strokeWidth={2} />
          </View>
          <View className="flex-1">
            <Text className="font-inter-bold text-base text-ink">Ticket {ticketNo} of {ticketNo}</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">
              {order?.ticketName ?? "Regular"} · ID {order?.id ?? ""}-{String(ticketNo).padStart(2, "0")}
            </Text>
          </View>
          <View className="h-6 w-6 items-center justify-center rounded-full border-2 border-brand">
            <View className="h-3 w-3 rounded-full bg-brand" />
          </View>
        </View>

        <Text className="mt-6 font-inter-semibold text-base text-ink">Send to</Text>
        <View className="mt-2 flex-row items-center gap-3 rounded-full bg-field px-5 py-4">
          <Search size={20} color="#5E5A74" strokeWidth={2} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Name, phone or email"
            placeholderTextColor="#5E5A74"
            className="flex-1 font-inter text-base text-ink"
          />
        </View>

        <View className="mt-4 gap-3">
          {people.map((p) => {
            const active = selected === p.id;
            return (
              <Pressable
                key={p.id}
                onPress={() => setSelected(p.id)}
                className={`flex-row items-center gap-4 rounded-3xl border-2 bg-white p-4 ${
                  active ? "border-brand bg-[#F3EEFD]" : "border-line"
                }`}
              >
                <Image source={p.image} style={{ width: 48, height: 48, borderRadius: 24 }} contentFit="cover" />
                <View className="flex-1">
                  <Text className="font-inter-bold text-base text-ink">{p.name}</Text>
                  <Text className="mt-0.5 font-inter text-sm text-muted">{p.status}</Text>
                </View>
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

        <View className="mt-5 flex-row items-start gap-3 rounded-2xl bg-[#F3EEFD] p-4">
          <ShieldCheck size={18} color="#6A12DA" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-brand">
            This ticket’s QR code stops working on your phone and a new one is made for {chosen?.name.split(" ")[0] ?? "them"}.
          </Text>
        </View>
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button
          title={chosen ? `Send ticket to ${chosen.name.split(" ")[0]}` : "Choose someone"}
          onPress={send}
        />
      </View>
    </View>
  );
}