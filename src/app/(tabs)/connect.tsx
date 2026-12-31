import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Search, X } from "lucide-react-native";
import { EVENT_INFO, PEOPLE, REQUESTS } from "../../lib/people";

const CORAL = "#F0525A";

// Community cards on this tab
const COMMUNITIES = [
  { id: "jazz", title: EVENT_INFO.jazz.title, members: EVENT_INFO.jazz.members, image: EVENT_INFO.jazz.image, newCount: 3, going: false },
  { id: "afro", title: EVENT_INFO.afro.title, members: EVENT_INFO.afro.members, image: EVENT_INFO.afro.image, newCount: 0, going: true },
];

// Message rows: connected people only
const MESSAGES = PEOPLE.filter((p) => p.connected).map((p, i) => ({
  id: p.id,
  name: p.name,
  photo: p.photo,
  text: i === 0 ? "See you at the gate at 19:30? I’ll be in green" : "That set was unreal. Same time next month?",
  time: i === 0 ? "2m" : "Tue",
  unread: i === 0,
}));

function SectionTitle({ children, action, onAction }: { children: string; action?: string; onAction?: () => void }) {
  return (
    <View className="mt-8 flex-row items-center justify-between">
      <Text className="font-inter-bold text-xl text-ink">{children}</Text>
      {action ? (
        <Pressable onPress={onAction}>
          <Text className="font-inter-semibold text-sm text-muted">{action}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

export default function ConnectTab() {
  const insets = useSafeAreaInsets();
  const [requests, setRequests] = useState(REQUESTS);
  const removeRequest = (id: string) => setRequests((list) => list.filter((r) => r.id !== id));

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 140 }}
      >
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <Text className="font-inter-bold text-4xl tracking-tight text-ink">Connect</Text>
          {/* TEMPORARY: search not built yet */}
          <Pressable
            onPress={() => {}}
            className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
          >
            <Search size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>

        {/* Requests */}
        <SectionTitle
          action="See all"
          onAction={() => router.push("/social/requests")}
        >
          {`Requests · ${requests.length}`}
        </SectionTitle>
        <View className="mt-4 gap-3">
          {requests.map((r) => (
            <View key={r.id} className="flex-row items-center gap-3 rounded-3xl bg-white p-4">
              <Image source={r.photo} style={{ width: 56, height: 56, borderRadius: 28 }} contentFit="cover" />
              <View className="flex-1">
                <Text className="font-inter-bold text-base text-ink">{r.name}</Text>
                <Text className="mt-0.5 font-inter text-sm text-muted">{r.note}</Text>
              </View>
              <Pressable
                onPress={() => removeRequest(r.id)}
                className="h-11 items-center justify-center rounded-full bg-lime px-5"
              >
                <Text className="font-inter-bold text-sm text-ink">Accept</Text>
              </Pressable>
              <Pressable
                onPress={() => removeRequest(r.id)}
                className="h-11 w-11 items-center justify-center rounded-full bg-field"
              >
                <X size={18} color="#13111C" strokeWidth={2} />
              </Pressable>
            </View>
          ))}
        </View>

        {/* Communities */}
        <SectionTitle>Your event communities</SectionTitle>
        <View className="mt-4 flex-row gap-3">
          {COMMUNITIES.map((c) => (
            <Pressable
              key={c.id}
              onPress={() => router.push({ pathname: "/social/community/[id]", params: { id: c.id } })}
              className="flex-1 overflow-hidden rounded-3xl bg-white"
              style={{ shadowColor: "#000", shadowOpacity: 0.08, shadowRadius: 12, elevation: 3 }}
            >
              <Image source={c.image} style={{ width: "100%", height: 96 }} contentFit="cover" />
              <View className="p-4">
                <Text className="font-inter-bold text-base leading-5 text-ink">{c.title}</Text>
                <Text className="mt-1 font-inter text-sm text-muted">{c.members} members</Text>
                {c.newCount > 0 ? (
                  <View className="mt-2 self-start rounded-lg px-2.5 py-1" style={{ backgroundColor: CORAL }}>
                    <Text className="font-inter-bold text-xs text-ink">{c.newCount} new</Text>
                  </View>
                ) : null}
                {c.going ? (
                  <Pressable
                    onPress={() => router.push({ pathname: "/social/who-going/[id]", params: { id: c.id } })}
                  >
                    <Text className="mt-2 font-inter-semibold text-sm text-brand">Who’s going</Text>
                  </Pressable>
                ) : null}
              </View>
            </Pressable>
          ))}
        </View>

        {/* Messages */}
        <SectionTitle>Messages</SectionTitle>
        <View className="mt-2">
          {MESSAGES.map((m) => (
            <Pressable
              key={m.id}
              onPress={() => router.push({ pathname: "/social/chat/[id]", params: { id: m.id } })}
              className="flex-row items-center gap-4 py-4"
            >
              <View className="rounded-full p-[2px]" style={{ borderWidth: 2, borderColor: "#AEE81A" }}>
                <Image source={m.photo} style={{ width: 56, height: 56, borderRadius: 28 }} contentFit="cover" />
              </View>
              <View className="flex-1">
                <Text className="font-inter-bold text-base text-ink">{m.name}</Text>
                <Text
                  className={`mt-0.5 font-inter text-sm ${m.unread ? "font-inter-semibold text-ink" : "text-muted"}`}
                  numberOfLines={2}
                >
                  {m.text}
                </Text>
              </View>
              <View className="items-end gap-2">
                <Text className="font-inter text-xs text-muted">{m.time}</Text>
                {m.unread ? <View className="h-2.5 w-2.5 rounded-full bg-brand" /> : null}
              </View>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}