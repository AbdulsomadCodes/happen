import { useEffect } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../components/Button";
import { addOrder } from "../../lib/orders";
import { checkout } from "../../lib/ticketFlow";
import { events } from "../../lib/events";
import { SERVICE_FEE, ticketsFor } from "../../lib/tickets";

const successBadge = require("../../../assets/images/success-badge.png");

export default function Done() {
  const insets = useSafeAreaInsets();
  const event = events.find((e) => e.id === checkout.eventId) ?? events[0];
  const ticket = ticketsFor(event.id).find((t) => t.id === checkout.ticketId) ?? ticketsFor(event.id)[1];

  // Creates the order once, even if the effect runs twice in development
  useEffect(() => {
    if (checkout.orderId) return;
    const unit = checkout.unitPrice ?? ticket.price;
    const qty = checkout.quantity;
    const id = `HTK-${Date.now().toString(36).toUpperCase()}`;
    checkout.orderId = id;
    addOrder({
      id,
      eventId: event.id,
      title: event.title,
      time: event.time,
      venue: event.venue,
      image: event.image,
      ticketName: ticket.name,
      quantity: qty,
      total: unit * qty + SERVICE_FEE * qty,
      createdAt: new Date().toISOString(),
    });
  }, []);

  return (
    <View
      className="flex-1 justify-between bg-surface px-6"
      style={{ paddingTop: insets.top + 48, paddingBottom: insets.bottom + 24 }}
    >
      <View className="items-center">
        <Image source={successBadge} style={{ width: 88, height: 88 }} resizeMode="contain" />
        <Text className="mt-6 font-inter-bold text-2xl text-ink">You're going</Text>
        <Text className="mt-2 text-center font-inter text-base text-muted">
          Your tickets are in the Tickets tab.
        </Text>
      </View>
      <View className="gap-3">
        <Button title="View my tickets" onPress={() => router.replace("/tickets")} />
       <Button title="Back to event" variant="outline" onPress={() => router.replace("/discover")} />
      </View>
    </View>
  );
}