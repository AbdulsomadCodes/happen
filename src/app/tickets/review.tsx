import { useState } from "react";
import { Modal, Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertTriangle, ChevronLeft, X } from "lucide-react-native";
import { events, formatPrice } from "../../lib/events";
import { checkout } from "../../lib/ticketFlow";
import { PRICE_BUMP, SERVICE_FEE, ticketsFor } from "../../lib/tickets";
import { goBack } from "../../lib/navigation";
import { Button } from "../../components/Button";

export default function Review() {
  const insets = useSafeAreaInsets();
  const event = events.find((e) => e.id === checkout.eventId) ?? events[0];
  const ticket = ticketsFor(event.id).find((t) => t.id === checkout.ticketId) ?? ticketsFor(event.id)[1];
  const [priceOpen, setPriceOpen] = useState(false);
  const [priceAccepted, setPriceAccepted] = useState(false);

  const unitPrice = priceAccepted && ticket.id === PRICE_BUMP.ticketId ? PRICE_BUMP.to : ticket.price;
  const qty = checkout.quantity;
  const total = unitPrice * qty + SERVICE_FEE * qty;

const confirm = () => {
  // TEMPORARY: simulates a price change the first time the order is reviewed
  if (!priceAccepted && ticket.id === PRICE_BUMP.ticketId) {
    setPriceOpen(true);
    return;
  }
  checkout.unitPrice = unitPrice;
  router.push("/payment");
};

  const money = (n: number) => formatPrice(n).replace("From ", "");

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 140,
        }}
      >
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => goBack("/tickets/quantity")}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
          >
            <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Text className="font-inter-bold text-base text-ink">Review order</Text>
          <View className="w-12" />
        </View>

        <Text className="mt-8 font-inter-bold text-4xl tracking-tight text-ink">{event.title}</Text>
        <Text className="mt-2 font-inter text-base text-muted">{event.time} · {event.venue}</Text>

        <View className="mt-8 gap-3 rounded-3xl bg-field p-5">
          <Row label={`${qty} × ${ticket.name}`} value={money(unitPrice * qty)} />
          <Row label="Service fee" value={money(SERVICE_FEE * qty)} />
          <View className="h-px bg-line" />
          <Row label="Total" value={money(total)} bold />
        </View>
      </ScrollView>

      <View
        className="absolute left-4 right-4 flex-row items-center justify-between rounded-full bg-tabbar px-6 py-3"
        style={{ bottom: insets.bottom + 8 }}
      >
        <View>
          <Text className="font-inter-bold text-xl text-white">{money(total)}</Text>
          <Text className="font-inter text-xs text-white/70">{qty} tickets · fees included</Text>
        </View>
        <Pressable onPress={confirm} className="h-14 items-center justify-center rounded-full bg-lime px-8">
          <Text className="font-inter-bold text-base text-ink">Pay now</Text>
        </Pressable>
      </View>

      {/* Price changed sheet */}
      <Modal visible={priceOpen} transparent animationType="fade" onRequestClose={() => setPriceOpen(false)}>
        <View className="flex-1 items-center justify-center bg-night/50 px-6">
          <View className="w-full rounded-3xl bg-white p-6">
            <View className="flex-row items-start justify-between">
              <View className="h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF4DB]">
                <AlertTriangle size={26} color="#8A5A00" strokeWidth={2} />
              </View>
              <Pressable onPress={() => setPriceOpen(false)} className="h-10 w-10 items-center justify-center rounded-full bg-field">
                <X size={18} color="#13111C" strokeWidth={2} />
              </Pressable>
            </View>

            <Text className="mt-5 font-inter-bold text-2xl text-ink">The price has changed</Text>
            <Text className="mt-2 font-inter text-base leading-6 text-muted">
              The organiser updated {ticket.name} tickets while you were choosing.
            </Text>

            <View className="mt-5 rounded-2xl bg-field p-5">
              <View className="flex-row justify-between">
                <Text className="font-inter text-base text-muted">Was</Text>
                <Text className="font-inter text-base text-muted line-through">{money(PRICE_BUMP.from)}</Text>
              </View>
              <View className="my-3 h-px border-b border-dashed border-line" />
              <View className="flex-row items-center justify-between">
                <Text className="font-inter-bold text-base text-ink">Now</Text>
                <Text className="font-inter-bold text-2xl text-ink">{money(PRICE_BUMP.to)}</Text>
              </View>
            </View>

            <View className="mt-6 gap-3">
              <Button
                title="Accept new total"
                onPress={() => {
                  setPriceAccepted(true);
                  setPriceOpen(false);
                }}
              />
              <Pressable onPress={() => setPriceOpen(false)} className="items-center py-2">
                <Text className="font-inter-bold text-base text-ink underline">Go back</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

function Row({ label, value, bold = false }: { label: string; value: string; bold?: boolean }) {
  return (
    <View className="flex-row items-center justify-between">
      <Text className={`font-inter ${bold ? "font-inter-bold text-lg text-ink" : "text-base text-muted"}`}>
        {label}
      </Text>
      <Text className={`font-inter-semibold ${bold ? "text-xl text-ink" : "text-base text-ink"}`}>{value}</Text>
    </View>
  );
}