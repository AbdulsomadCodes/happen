import { useState } from "react";
import {  Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { events } from "../../lib/events";
import { formatPrice } from "../../lib/events";
import { checkout } from "../../lib/ticketFlow";
import { ticketsFor } from "../../lib/tickets";
import { goBack } from "../../lib/navigation";
import { ProgressBar, StepBottomBar } from "../../components/TicketSteps";
import { Image } from "expo-image";

export default function SelectTicket() {
  const insets = useSafeAreaInsets();
  const { id = "afrobeats-roof" } = useLocalSearchParams<{ id?: string }>();
  const event = events.find((e) => e.id === id) ?? events[0];
  const types = ticketsFor(event.id);
  const [selected, setSelected] = useState<string | null>("regular");

  const chosen = types.find((t) => t.id === selected);

  const next = () => {
    if (!chosen) return;
    checkout.eventId = event.id;
    checkout.ticketId = chosen.id;
    router.push("/tickets/quantity");
  };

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
            onPress={() => goBack("/event/[id]")}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
          >
            <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Text className="font-inter-bold text-base text-ink">Tickets</Text>
          <View className="w-12" />
        </View>

        <EventHeader title={event.title} meta={`${event.time} · ${event.venue}`} image={event.image} />
        <ProgressBar step={1} label="Ticket type" />

        <Text className="mt-2 font-inter-bold text-4xl tracking-tight text-ink">Choose a ticket</Text>

        <View className="mt-6 gap-4">
          {types.map((t) => {
            const on = selected === t.id;
            return (
              <Pressable
                key={t.id}
                disabled={t.soldOut}
                onPress={() => setSelected(t.id)}
                className={`rounded-3xl border-2 p-5 ${
                  t.soldOut
                    ? "border-hairline bg-field"
                    : on
                    ? "border-brand bg-[#F3EEFD]"
                    : "border-line bg-white"
                }`}
              >
                <View className="flex-row items-center gap-4">
                  <View
                    className={`h-7 w-7 items-center justify-center rounded-full border-2 ${
                      on ? "border-brand" : "border-line"
                    }`}
                  >
                    {on ? <View className="h-3.5 w-3.5 rounded-full bg-brand" /> : null}
                  </View>
                  <View className="flex-1">
                    <Text className={`font-inter-bold text-lg ${t.soldOut ? "text-muted" : "text-ink"}`}>
                      {t.name}
                    </Text>
                    <Text className="mt-1 font-inter text-sm text-muted">{t.note}</Text>
                  </View>
                  <Text className={`font-inter-bold text-lg ${t.soldOut ? "text-muted" : "text-ink"}`}>
                    {formatPrice(t.price).replace("From ", "")}
                  </Text>
                </View>
                {t.left && !t.soldOut && t.left <= 12 ? (
                  <View className="mt-3 self-start rounded-lg bg-[#FFF4DB] px-3 py-1.5">
                    <Text className="font-inter-bold text-sm text-[#8A5A00]">{t.left} left</Text>
                  </View>
                ) : null}
              </Pressable>
            );
          })}
        </View>

        <View className="mt-6 flex-row items-center gap-2">
          <Text className="font-inter text-sm text-muted">Refundable until 12 Dec.</Text>
          <Text className="font-inter-semibold text-sm text-ink underline">Read policy</Text>
        </View>
      </ScrollView>

      <StepBottomBar
        bottom={insets.bottom}
        price={chosen ? formatPrice(chosen.price).replace("From ", "") : "—"}
        sub={chosen ? `${chosen.name} · fees included` : "Choose a ticket"}
        cta="Continue"
        disabled={!chosen}
        onPress={next}
      />
    </View>
  );
}

export function EventHeader({ title, meta, image }: { title: string; meta: string; image: any }) {
  return (
    <View className="mt-6 flex-row items-center gap-4">
      <Image source={image} style={{ width: 56, height: 56, borderRadius: 14 }} contentFit="cover" />
      <View className="flex-1">
        <Text className="font-inter-bold text-base text-ink">{title}</Text>
        <Text className="mt-1 font-inter text-sm text-muted">{meta}</Text>
      </View>
    </View>
  );
}