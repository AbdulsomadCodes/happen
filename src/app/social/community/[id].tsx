import { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowRight, ChevronLeft, Heart, Users } from "lucide-react-native";
import { EVENT_INFO, PEOPLE } from "../../../lib/people";

type Msg = { id: string; name: string; photo: any; time: string; text: string; likes?: number; replies?: number };

// TEMPORARY: seed messages. Replace with your community API.
const SEED: Msg[] = [
  { id: "1", name: "Kemi M.", photo: PEOPLE[0].photo, time: "12m", text: "Anyone coming from Yaba? Happy to share a ride." },
  { id: "2", name: "Kwame A.", photo: PEOPLE[1].photo, time: "40m", text: "Last time they played a highlife medley at the end. Stay till close.", likes: 8, replies: 3 },
  { id: "3", name: "Ada E.", photo: PEOPLE[3].photo, time: "1h", text: "First jazz night for me. Any dress code?" },
];

export default function CommunityChat() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = EVENT_INFO[(id as keyof typeof EVENT_INFO) ?? "jazz"] ?? EVENT_INFO.jazz;
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState("");

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: String(Date.now()), name: "You", photo: PEOPLE[0].photo, time: "now", text }]);
    setDraft("");
  };

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 }}>
      <View className="flex-row items-center justify-between px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">{event.title}</Text>
        <Pressable
          onPress={() => router.push({ pathname: "/social/who-going/[id]", params: { id: id ?? "jazz" } })}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <Users size={20} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>
      <Text className="mt-2 text-center font-inter text-sm text-muted">
        {event.members} members · only people with tickets
      </Text>

      {/* Pinned message */}
      <View className="mx-6 mt-4 rounded-3xl bg-[#F3EEFD] p-4">
        <Text className="font-inter-bold text-xs text-brand">Pinned · Jazz Lagos Collective</Text>
        <Text className="mt-1 font-inter text-sm leading-5 text-ink">
          Doors at 19:00. First set 19:45 sharp. Parking on Admiralty Way fills up early, so come by ride-hailing if you can.
        </Text>
      </View>

      <FlatList
        className="mt-4 flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, gap: 20, paddingBottom: 16 }}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (
          <View className="flex-row gap-3">
            <Image source={item.photo} style={{ width: 40, height: 40, borderRadius: 20 }} contentFit="cover" />
            <View className="flex-1">
              <View className="flex-row items-center gap-2">
                <Text className="font-inter-bold text-sm text-ink">{item.name}</Text>
                <Text className="font-inter text-xs text-muted">{item.time}</Text>
              </View>
              <Text className="mt-1 font-inter text-base leading-6 text-ink">{item.text}</Text>
              {item.likes ? (
                <View className="mt-2 flex-row items-center gap-1">
                  <Heart size={14} color="#13111C" strokeWidth={2} fill="#13111C" />
                  <Text className="font-inter-semibold text-xs text-ink">
                    {item.likes} · {item.replies ?? 0} replies
                  </Text>
                </View>
              ) : null}
            </View>
          </View>
        )}
      />

      <View className="mx-6 flex-row items-center gap-3">
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          placeholder="Write to the community"
          placeholderTextColor="#5E5A74"
          className="h-14 flex-1 rounded-full bg-field px-5 font-inter text-base text-ink"
        />
        <Pressable onPress={send} className="h-14 w-14 items-center justify-center rounded-full bg-brand">
          <ArrowRight size={22} color="#FFFFFF" strokeWidth={2.5} />
        </Pressable>
      </View>
    </View>
  );
}