import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import {
  AlertTriangle,
  Bell,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  Heart,
  MapPin,
  Share,
  ShieldCheck,
  Ticket,
} from "lucide-react-native";
import { events } from "../../lib/events";
import { detailFor } from "../../lib/eventDetails";
import { distanceLabel } from "../../lib/search";
import { goBack } from "../../lib/navigation";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View className="mt-8">
      <Text className="font-inter-bold text-2xl tracking-tight text-ink">{title}</Text>
      <View className="mt-4">{children}</View>
    </View>
  );
}

function InfoRow({
  Icon,
  title,
  sub,
  action,
  onAction,
}: {
  Icon: typeof Calendar;
  title: string;
  sub?: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <View className="flex-row items-center gap-4 py-3">
      <View className="h-14 w-14 items-center justify-center rounded-2xl bg-field">
        <Icon size={22} color="#13111C" strokeWidth={2} />
      </View>
      <View className="flex-1">
        <Text className="font-inter-semibold text-base text-ink">{title}</Text>
        {sub ? <Text className="mt-1 font-inter text-sm text-muted">{sub}</Text> : null}
      </View>
      {action ? (
        <Pressable onPress={onAction} hitSlop={8}>
          <Text className="font-inter-semibold text-sm text-brand">{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export default function EventDetails() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const event = events.find((e) => e.id === id) ?? events[0];
  const detail = detailFor(event);
  const [saved, setSaved] = useState(false);

  const dateLine = `${event.time.split(" ")[0]} ${event.dayNum} ${event.month[0]}${event.month.slice(1).toLowerCase()} · ${event.time.split(" ")[1]}`;

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 130 }}
      >
        {/* Hero */}
        <View className="h-[400px] overflow-hidden">
          <Image source={event.image} style={{ width: "100%", height: "100%" }} contentFit="cover" />
        </View>

        <View className="px-6 pt-6">
          {/* Tags */}
          <View className="flex-row gap-2">
            <View className="rounded-full bg-field px-4 py-2">
              <Text className="font-inter-semibold text-sm text-muted">{event.category}</Text>
            </View>
            {detail.soldOut ? (
              <View className="flex-row items-center gap-1 rounded-full bg-[#FDE4E4] px-4 py-2">
                <AlertTriangle size={14} color="#C62828" strokeWidth={2} />
                <Text className="font-inter-bold text-sm text-danger">Sold out</Text>
              </View>
            ) : event.sellingFast ? (
              <View className="rounded-full bg-[#F0525A] px-4 py-2">
                <Text className="font-inter-bold text-sm text-white">Selling fast</Text>
              </View>
            ) : null}
          </View>

          <Text className="mt-4 font-inter-bold text-4xl leading-[44px] tracking-tight text-ink">
            {event.title}
          </Text>

          {/* Info rows */}
          <View className="mt-5">
            <InfoRow Icon={Calendar} title={dateLine} sub="Doors 19:00 · Lagos time" />
            <InfoRow
              Icon={MapPin}
              title={`${event.venue}`}
              sub={`${distanceLabel(event)} away`}
              action="Directions"
            />
            <InfoRow
              Icon={Ticket}
              title={`From ₦${event.price.toLocaleString("en-US")} · fees included`}
              sub={`${detail.ticketsLeft} left`}
            />
          </View>

          {detail.soldOut ? (
            <View className="mt-4 flex-row gap-3 rounded-2xl bg-[#FFF4DB] p-4">
              <Clock size={20} color="#8A5A00" strokeWidth={2} />
              <Text className="flex-1 font-inter text-sm leading-5 text-[#8A5A00]">
                <Text className="font-inter-bold">Sold out.</Text> The organiser may release more
                tickets. We’ll tell you first.
              </Text>
            </View>
          ) : null}

          <Section title="About">
            <Text className="font-inter text-base leading-6 text-muted">{detail.about}</Text>
          </Section>

          {detail.lineup.length > 0 ? (
            <Section title="Lineup">
              <View className="gap-5">
                {detail.lineup.map((l) => (
                  <View key={l.name} className="flex-row items-center gap-4">
                    <Text className="w-14 font-inter-semibold text-base text-ink">{l.time}</Text>
                    <Image
                      source={l.image}
                      style={{ width: 56, height: 56, borderRadius: 28, borderWidth: 2, borderColor: "#FFFFFF" }}
                      contentFit="cover"
                    />
                    <View className="flex-1">
                      <Text className="font-inter-semibold text-base text-ink">{l.name}</Text>
                      <Text className="mt-1 font-inter text-sm text-muted">{l.role}</Text>
                    </View>
                  </View>
                ))}
              </View>
            </Section>
          ) : null}

          <Section title="Who’s going">
            <View className="rounded-3xl bg-white p-5">
              <View className="flex-row items-start justify-between">
                <View className="flex-row">
                  {detail.going.map((p, i) => (
                    <View key={p.name} className="items-center" style={{ marginLeft: i === 0 ? 0 : -8 }}>
                      <Image
                        source={p.image}
                        style={{
                          width: 56,
                          height: 56,
                          borderRadius: 28,
                          borderWidth: i === 0 ? 3 : 0,
                          borderColor: "#AEE81A",
                        }}
                        contentFit="cover"
                      />
                      <Text className="mt-2 font-inter-semibold text-sm text-ink">{p.name}</Text>
                    </View>
                  ))}
                </View>
                <View className="items-end">
                  <Text className="font-inter-bold text-lg text-ink">+{detail.goingCount} going</Text>
                  <Pressable onPress={() => {}}>
                    <Text className="mt-1 font-inter-semibold text-sm text-brand">See who’s going</Text>
                  </Pressable>
                </View>
              </View>
            </View>
          </Section>

          <Section title="Good to know">
            <View className="flex-row flex-wrap gap-2">
              <View className="rounded-full bg-field px-4 py-2">
                <Text className="font-inter-semibold text-sm text-muted">{detail.ageLimit}</Text>
              </View>
              <View className="rounded-full bg-field px-4 py-2">
                <Text className="font-inter-semibold text-sm text-muted">{detail.dressCode}</Text>
              </View>
            </View>
            <Pressable className="mt-4 flex-row items-center gap-3 py-2">
              <ShieldCheck size={20} color="#13111C" strokeWidth={2} />
              <Text className="flex-1 font-inter-semibold text-base text-ink">{detail.refundNote}</Text>
              <ChevronRight size={18} color="#13111C" strokeWidth={2} />
            </Pressable>
          </Section>

          {/* Organiser */}
          <Pressable className="mt-8 flex-row items-center gap-4 rounded-3xl bg-field p-4">
            <Image source={detail.organiser.image} style={{ width: 52, height: 52, borderRadius: 26 }} contentFit="cover" />
            <View className="flex-1">
              <Text className="font-inter-bold text-base text-ink">{detail.organiser.name}</Text>
              <Text className="mt-1 font-inter text-sm text-muted">
                {detail.organiser.verified ? "Verified organiser" : "Organiser"}
              </Text>
            </View>
            <ChevronRight size={18} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>
      </ScrollView>

      {/* Floating header */}
      <View
        className="absolute left-0 right-0 flex-row items-center justify-between px-6"
        style={{ top: insets.top + 12 }}
      >
        <Pressable
          onPress={() => goBack("/discover")}
          className="h-12 w-12 items-center justify-center rounded-full bg-black/40"
        >
          <ChevronLeft size={22} color="#FFFFFF" strokeWidth={2} />
        </Pressable>
        <View className="flex-row gap-3">
          <Pressable className="h-12 w-12 items-center justify-center rounded-full bg-black/40">
            <Share size={20} color="#FFFFFF" strokeWidth={2} />
          </Pressable>
          <Pressable
            onPress={() => setSaved((s) => !s)}
            className="h-12 w-12 items-center justify-center rounded-full bg-black/40"
          >
            <Heart size={20} color="#FFFFFF" strokeWidth={2} fill={saved ? "#FFFFFF" : "none"} />
          </Pressable>
        </View>
      </View>

      {/* Bottom purchase bar */}
      <View
        className="absolute left-4 right-4 flex-row items-center justify-between rounded-full bg-tabbar px-6 py-3"
        style={{ bottom: insets.bottom + 8 }}
      >
        {detail.soldOut ? (
          <>
            <View>
              <Text className="font-inter-bold text-xl text-white">Sold out</Text>
              <Text className="font-inter text-xs text-white/70">Notify me if tickets return</Text>
            </View>
            <Pressable className="h-14 flex-row items-center gap-2 rounded-full bg-lime px-6">
              <Bell size={18} color="#13111C" strokeWidth={2} />
              <Text className="font-inter-bold text-base text-ink">Notify me</Text>
            </Pressable>
          </>
        ) : (
          <>
            <View>
              <Text className="font-inter-bold text-xl text-white">
                From ₦{event.price.toLocaleString("en-US")}
              </Text>
              <Text className="font-inter text-xs text-white/70">
                Fees included · {detail.ticketsLeft} left
              </Text>
            </View>
            <Pressable
              onPress={() => router.push({ pathname: "/tickets/select", params: { id: event.id } })}
              className="h-14 items-center justify-center rounded-full bg-lime px-8"
            >
              <Text className="font-inter-bold text-base text-ink">Get tickets</Text>
            </Pressable>
          </>
        )}
      </View>
    </View>
  );
}