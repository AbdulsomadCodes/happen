import { useEffect } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, ChevronRight, Share2 } from "lucide-react-native";
import { Button } from "../../components/Button";
import { addOrder } from "../../lib/orders";
import { checkout } from "../../lib/ticketFlow";
import { events } from "../../lib/events";
import { SERVICE_FEE, ticketsFor } from "../../lib/tickets";

const shapeGreen = require("../../../assets/images/shape-green.png");
const shapeRed = require("../../../assets/images/shape-red.png");
const shapePurple = require("../../../assets/images/shape-purple.png");

const avatars = [
  require("../../../assets/images/avatar-tunde.png"),
  require("../../../assets/images/avatar-tunde-2.png"),
  require("../../../assets/images/avatar-ada.png"),
];

export default function Done() {
  const insets = useSafeAreaInsets();
  const event = events.find((e) => e.id === checkout.eventId) ?? events[0];
  const ticketTypes = ticketsFor(event.id);
  const ticket =
    ticketTypes.find((t) => t.id === checkout.ticketId) ?? ticketTypes[0];
  const qty = checkout.quantity;

  useEffect(() => {
    if (checkout.orderId) return;
    const unit = checkout.unitPrice ?? ticket.price;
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
      total: (unit + SERVICE_FEE) * qty,
      createdAt: new Date().toISOString(),
    });
  }, []);

  return (
    <View
      className="flex-1 bg-surface"
      style={{ paddingBottom: insets.bottom + 16 }}
    >
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 32,
          paddingHorizontal: 24,
          paddingBottom: 24,
        }}
      >
        <View className="h-[340px] w-full">
          {/* Green pill, left, behind the card */}
          <Image
            source={shapeGreen}
            style={{
              position: "absolute",
              left: 0,
              top: 80,
              width: 110,
              height: 225,
              transform: [{ rotate: "-12deg" }],
            }}
            contentFit="contain"
          />

          {/* Red circle, top right */}
          <Image
            source={shapeRed}
            style={{
              position: "absolute",
              right: 40,
              top: 60,
              width: 90,
              height: 90,
            }}
            contentFit="contain"
          />

          {/* Purple pill, right side, lower than the red circle */}
          <Image
            source={shapePurple}
            style={{
              position: "absolute",
              right: 8,
              top: 150,
              width: 95,
              height: 170,
              transform: [{ rotate: "14deg" }],
            }}
            contentFit="contain"
          />

          {/* Event card, slightly tilted, over the green pill */}
          <View
            className="absolute overflow-hidden rounded-3xl bg-white"
            style={{
              left: 75,
              top: 88,
              width: 235,
              transform: [{ rotate: "-5deg" }],
              shadowColor: "#000",
              shadowOpacity: 0.12,
              shadowRadius: 16,
              elevation: 6,
            }}
          >
            <Image
              source={event.image}
              style={{ width: "100%", height: 110 }}
              contentFit="cover"
            />
            <View className="p-3">
              <Text className="font-inter-bold text-base text-ink">
                {event.title}
              </Text>
              <Text className="mt-1 font-inter text-xs text-muted">
                {event.time} · {qty} × {ticket.name}
              </Text>
              <View className="mt-2 self-start rounded-lg bg-lime/30 px-2.5 py-1">
                <Text className="font-inter-semibold text-[11px] text-[#3D5A00]">
                  Saved offline
                </Text>
              </View>
            </View>
          </View>
        </View>

        <Text className="mt-8 text-center font-inter-bold text-4xl tracking-tight text-ink">
          You’re going!
        </Text>
        <Text className="mt-3 px-4 text-center font-inter text-base leading-6 text-muted">
          {qty} ticket{qty === 1 ? "" : "s"} {qty === 1 ? "is" : "are"} in your
          wallet and work without internet.
        </Text>

        <Pressable
          onPress={() => {}}
          className="mt-8 flex-row items-center gap-4 rounded-3xl bg-white p-4"
        >
          <View className="flex-row">
            {avatars.map((src, i) => (
              <Image
                key={i}
                source={src}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  marginLeft: i === 0 ? 0 : -10,
                  borderWidth: 2,
                  borderColor: "#FFFFFF",
                }}
                contentFit="cover"
              />
            ))}
            <View
              className="h-10 w-10 items-center justify-center rounded-full bg-[#F0525A]"
              style={{
                marginLeft: -10,
                borderWidth: 2,
                borderColor: "#FFFFFF",
              }}
            >
              <Text className="font-inter-bold text-xs text-white">+38</Text>
            </View>
          </View>
          <Text className="flex-1 font-inter-semibold text-base text-ink">
            See who else is going
          </Text>
          <ChevronRight size={20} color="#13111C" />
        </Pressable>
      </ScrollView>

      <View className="gap-3 px-6">
        <Button
          title="View tickets"
          onPress={() => router.replace("/tickets")}
        />
        <View className="flex-row gap-3">
          <Pressable
            onPress={() => {}}
            className="h-14 flex-1 flex-row items-center justify-center gap-2 rounded-full border-2 border-line"
          >
            <Bell size={18} color="#13111C" strokeWidth={2} />
            <Text className="font-inter-semibold text-base text-ink">
              Remind me
            </Text>
          </Pressable>
          <Pressable
            onPress={() => {}}
            className="h-14 flex-1 flex-row items-center justify-center gap-2 rounded-full border-2 border-line"
          >
            <Share2 size={18} color="#13111C" strokeWidth={2} />
            <Text className="font-inter-semibold text-base text-ink">Share</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}