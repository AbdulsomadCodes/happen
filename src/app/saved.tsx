import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, ChevronLeft, Heart, Share, Check } from "lucide-react-native";
import { events } from "../lib/events";
import { getPerson } from "../lib/people";
import { SubScreen } from "../components/SubScreen";
import { EmptyState } from "../components/EmptyState";
import { Button } from "../components/Button";


type Tab = "upcoming" | "soon" | "past";

// TEMPORARY: mock saved events. Dates and prices are fixed until event data includes them.
const SAVED = [
  { id: "laugh-out-lagos", tab: "upcoming", title: "Laugh Out Lagos", meta: "Sat 19:00 · Lekki", price: "From ₦8,000" },
  { id: "street-food", tab: "upcoming", title: "Paint & Sip Sunday", meta: "Sun 15:00 · Ikeja GRA", price: "₦10,000" },
  { id: "highlife-sundays", tab: "upcoming", title: "Highlife Sundays", meta: "Sun 17:00 · Surulere", price: "From ₦6,000" },
  { id: "afrobeats-roof", tab: "past", title: "Afrobeats on the Roof · Nov", meta: "Sat 16 Nov · Victoria Island", badge: "You went" },
  { id: "food-market", tab: "past", title: "Food Market by the Lagoon", meta: "Sun 10 Nov · Ikoyi", badge: null, note: "Next one: Sat 11 Jan" },
  { id: "jazz-blues", tab: "past", title: "Jazz & Blues Night · Oct", meta: "Fri 25 Oct · Lekki Phase 1", badge: "You went" },
];

// TEMPORARY: mock on-sale events
const ON_SALE = [
  { id: "highlife-sundays", title: "Highlife Sundays", label: "On sale Mon 16 Dec, 10:00", meta: "New Year Special · Sun 29 Dec · Surulere" },
  { id: "laugh-out-lagos", title: "Laugh Out Lagos", label: "On sale Wed 18 Dec, 12:00", meta: "Boxing Day show · Thu 26 Dec · Lekki" },
  { id: "street-food", title: "Founders After Hours", label: "On sale Thu 2 Jan", meta: "January edition · Thu 16 Jan · Yaba" },
];

const CORAL = "#F0525A";

export default function SavedEvents() {
  const insets = useSafeAreaInsets();
  const [tab, setTab] = useState<Tab>("upcoming");
  const [saved, setSaved] = useState<Record<string, boolean>>(
    Object.fromEntries(SAVED.map((s) => [s.id, true]))
  );
  const [reminders, setReminders] = useState<Record<string, boolean>>({});
  const [items, setItems] = useState(SAVED);

  const image = (id: string) => events.find((e) => e.id === id)?.image ?? events[0].image;
  const visible = items.filter((s) => s.tab === tab && saved[s.id]);
  const friends = [getPerson("kemi"), getPerson("ada")].filter(Boolean);

  const tabs: { key: Tab; label: string }[] = [
    { key: "upcoming", label: "Upcoming" },
    { key: "soon", label: "On sale soon" },
    { key: "past", label: "Past" },
  ];

  const clearPast = () => setItems((list) => list.filter((s) => s.tab !== "past"));

    if (items.length === 0) {
    return (
      <SubScreen
        title="Saved events"
        footer={<Button title="Explore events" onPress={() => router.push("/search")} />}
      >
        <EmptyState
          icon={() => <Heart size={28} color="#13111C" strokeWidth={2} />}
          title="Save events to plan later"
          body="Tap the heart on any event. Share your saved list to plan with friends."
        />
      </SubScreen>
    );
  }
  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      {/* Header */}
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Saved events</Text>
        {/* TEMPORARY: share sheet not built yet */}
        <Pressable
          onPress={() => {}}
          className="absolute right-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <Share size={20} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      {/* Tabs */}
      <View className="mt-5 flex-row gap-2 px-6">
        {tabs.map((t) => {
          const active = tab === t.key;
          return (
            <Pressable
              key={t.key}
              onPress={() => setTab(t.key)}
              className={`rounded-full border-2 px-4 py-2 ${
                active ? "border-night bg-night" : "border-line bg-card"
              }`}
            >
              <Text className={`font-inter-semibold text-sm ${active ? "text-white" : "text-ink"}`}>
                {t.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        className="mt-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24, gap: 12 }}
      >
        {/* On sale soon */}
        {tab === "soon" ? (
          <>
            <Text className="font-inter text-sm leading-5 text-muted">
              We’ll alert you the moment tickets go on sale, before they sell out.
            </Text>
            {ON_SALE.map((e) => {
              const on = !!reminders[e.id + e.title];
              return (
                <View key={e.title} className="flex-row gap-4 rounded-3xl bg-card p-3">
                  <Image source={image(e.id)} style={{ width: 88, height: 88, borderRadius: 16 }} contentFit="cover" />
                  <View className="flex-1">
                    <View className="self-start rounded-lg px-2.5 py-1" style={{ backgroundColor: CORAL }}>
                      <Text className="font-inter-bold text-xs text-night">{e.label}</Text>
                    </View>
                    <Text className="mt-1.5 font-inter-bold text-base text-ink">{e.title}</Text>
                    <Text className="mt-0.5 font-inter text-xs text-muted">{e.meta}</Text>
                    <Pressable
                      onPress={() => setReminders((r) => ({ ...r, [e.id + e.title]: !on }))}
                      className={`mt-2 flex-row items-center gap-2 self-start rounded-full px-4 py-2 ${
                        on ? "border-2 border-line" : "bg-lime"
                      }`}
                    >
                      {on ? <Check size={14} color="#13111C" strokeWidth={2.5} /> : <Bell size={14} color="#0B0812" strokeWidth={2.5} />}
                      <Text className={`font-inter-bold text-sm ${on ? "text-ink" : "text-night"}`}>
                        {on ? "Reminder on" : "Remind me"}
                      </Text>
                    </Pressable>
                  </View>
                </View>
              );
            })}
          </>
        ) : null}

        {/* Upcoming and past */}
        {tab !== "soon" ? (
          <>
            {/* Friends interest card, shown on upcoming only */}
            {tab === "upcoming" && friends.length > 0 ? (
              <View className="flex-row items-center justify-between rounded-3xl bg-tint p-4">
                <View className="flex-row items-center gap-2">
                  <View className="flex-row">
                    {friends.map((f, i) => (
                      <Image
                        key={f!.id}
                        source={f!.photo}
                        style={{ width: 32, height: 32, borderRadius: 16, marginLeft: i === 0 ? 0 : -8, borderWidth: 2, borderColor: "#FFFFFF" }}
                        contentFit="cover"
                      />
                    ))}
                  </View>
                  <Text className="flex-1 font-inter-semibold text-sm text-ink">
                    Kemi and Ada are interested too
                  </Text>
                </View>
                {/* TEMPORARY: plan together not built yet */}
                <Pressable onPress={() => {}}>
                  <Text className="font-inter-bold text-sm text-brand underline">Plan together</Text>
                </Pressable>
              </View>
            ) : null}

            {visible.map((s) => (
              <View key={s.id} className="flex-row items-center gap-4 rounded-3xl bg-card p-3">
                <Image source={image(s.id)} style={{ width: 88, height: 88, borderRadius: 16 }} contentFit="cover" />
                <View className="flex-1">
                  {s.badge ? (
                    <View className="mb-1.5 self-start rounded-lg bg-lime px-2.5 py-1">
                      <Text className="font-inter-semibold text-xs text-night">✓ {s.badge}</Text>
                    </View>
                  ) : null}
                  <Text className="font-inter-bold text-base text-ink" numberOfLines={2}>{s.title}</Text>
                  <Text className="mt-0.5 font-inter text-sm text-muted">{s.meta}</Text>
                  {s.price ? <Text className="mt-0.5 font-inter-bold text-sm text-ink">{s.price}</Text> : null}
                  {s.note ? <Text className="mt-0.5 font-inter text-sm text-muted">{s.note}</Text> : null}
                </View>
                <Pressable
                  onPress={() => setSaved((m) => ({ ...m, [s.id]: false }))}
                  className="h-10 w-10 items-center justify-center"
                >
                  <Heart size={24} color={CORAL} strokeWidth={2} fill={CORAL} />
                </Pressable>
              </View>
            ))}

            {tab === "past" && visible.length > 0 ? (
              <Pressable onPress={clearPast} className="mt-2 items-center py-2">
                <Text className="font-inter-semibold text-sm text-muted underline">Clear past events</Text>
              </Pressable>
            ) : null}
          </>
        ) : null}
      </ScrollView>
    </View>
  );
}