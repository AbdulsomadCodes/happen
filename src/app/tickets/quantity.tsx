import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Minus, Plus } from "lucide-react-native";
import { events, formatPrice } from "../../lib/events";
import { checkout } from "../../lib/ticketFlow";
import { MAX_PER_ORDER, SERVICE_FEE, ticketsFor } from "../../lib/tickets";
import { goBack } from "../../lib/navigation";
import { ProgressBar } from "../../components/TicketSteps";
import { EventHeader } from "./select";
import { CheckoutBar } from "../../components/CheckoutBar";

export default function Quantity() {
  const insets = useSafeAreaInsets();
  const event = events.find((e) => e.id === checkout.eventId) ?? events[0];
  const types = ticketsFor(event.id);
  const ticket = types.find((t) => t.id === checkout.ticketId) ?? types[1];

  // Keep the quantity in state so the screen re-renders when it changes
  const [qty, setQty] = useState(checkout.quantity);
  const [checking, setChecking] = useState(false);

  const onContinue = () => {
    setChecking(true);
    // TEMPORARY: replace with your availability check. Then navigate on success.
    setTimeout(() => {
      setChecking(false);
      router.push("/tickets/review");
    }, 1500);
  };

  const set = (n: number) => {
    const v = Math.min(Math.max(n, 1), MAX_PER_ORDER);
    checkout.quantity = v;
    setQty(v);
  };

  const subtotal = ticket.price * qty;
  const fee = SERVICE_FEE * qty;
  const total = subtotal + fee;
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
            onPress={() => goBack("/tickets/select")}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-card"
          >
            <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Text className="font-inter-bold text-base text-ink">Tickets</Text>
          <View className="w-12" />
        </View>

        <EventHeader title={event.title} meta={`${event.time} · ${event.venue}`} image={event.image} />
        <ProgressBar step={2} label="Quantity" />

        <Text className="mt-2 font-inter-bold text-4xl tracking-tight text-ink">How many?</Text>
        <Text className="mt-2 font-inter text-base text-muted">
          {ticket.name} · {money(ticket.price)} each
        </Text>

        <View className="mt-8 flex-row items-center justify-center gap-6 rounded-full bg-field px-4 py-3">
          <Pressable
            onPress={() => set(qty - 1)}
            disabled={qty <= 1}
            className="h-16 w-16 items-center justify-center rounded-full bg-card"
          >
            <Minus size={22} color={qty <= 1 ? "#8E89A6" : "#13111C"} strokeWidth={2} />
          </Pressable>
          <Text className="w-16 text-center font-inter-bold text-4xl text-ink">{qty}</Text>
          <Pressable
            onPress={() => set(qty + 1)}
            disabled={qty >= MAX_PER_ORDER}
            className="h-16 w-16 items-center justify-center rounded-full bg-card"
          >
            <Plus size={22} color={qty >= MAX_PER_ORDER ? "#8E89A6" : "#13111C"} strokeWidth={2} />
          </Pressable>
        </View>
        <Text className="mt-3 text-center font-inter text-sm text-muted">
          Max {MAX_PER_ORDER} per order. Each ticket gets its own QR code.
        </Text>

        <View className="mt-8 gap-3 rounded-3xl bg-field p-5">
          <Row label={`${qty} × ${ticket.name}`} value={money(subtotal)} />
          <Row label="Service fee" value={money(fee)} />
          <View className="h-px bg-line" />
          <Row label="Total" value={money(total)} bold />
        </View>
      </ScrollView>

      <CheckoutBar
        total={money(total)}
        tickets={qty}
        checking={checking}
        onContinue={onContinue}
      />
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