import { useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowRight, ChevronLeft, MoreHorizontal } from "lucide-react-native";
import { EVENT_INFO, getPerson } from "../../../lib/people";

type Item =
  | { id: string; kind: "text"; from: "them" | "me"; text: string; time: string }
  | { id: string; kind: "event" };

export default function DirectChat() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = getPerson(id ?? "");
  const first = person?.name.split(" ")[0] ?? "them";
  const event = EVENT_INFO.jazz;

  // TEMPORARY: seed messages. Replace with your messages API.
  const [items, setItems] = useState<Item[]>([
    { id: "d", kind: "event" },
    { id: "1", kind: "text", from: "them", text: "Are you going to this one? The quartet is meant to be very good.", time: "18:02" },
    { id: "2", kind: "text", from: "me", text: "Yes! Got 2 tickets 🎷", time: "18:10" },
    { id: "3", kind: "text", from: "them", text: "Same. Let’s meet at the gate before doors.", time: "18:11" },
    { id: "4", kind: "text", from: "them", text: "See you at the gate at 19:30? I’ll be in green", time: "2m" },
  ]);
  const [draft, setDraft] = useState("");

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    setItems((p) => [...p, { id: String(Date.now()), kind: "text", from: "me", text, time: "now" }]);
    setDraft("");
  };

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 }}>
      <View className="mx-6 flex-row items-center justify-between">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <View className="flex-1 flex-row items-center gap-3 px-3">
          {person ? (
            <Image source={person.photo} style={{ width: 40, height: 40, borderRadius: 20 }} contentFit="cover" />
          ) : null}
          <View className="flex-1">
            <Text className="font-inter-bold text-base text-ink">{person?.name ?? "Chat"}</Text>
            {/* TEMPORARY: subtitle is fixed */}
            <Text className="font-inter text-xs text-muted">Both going to Jazz & Blues</Text>
          </View>
        </View>
        <Pressable
          onPress={() => router.push({ pathname: "/social/actions/[id]", params: { id: id ?? "" } })}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <MoreHorizontal size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      <FlatList
        className="mt-4 flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, gap: 12, paddingBottom: 12 }}
        data={items}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => {
          if (item.kind === "event") {
            return (
              <View className="w-64 overflow-hidden rounded-3xl bg-white">
                <Image source={event.image} style={{ width: "100%", height: 130 }} contentFit="cover" />
                <View className="p-4">
                  <Text className="font-inter-bold text-base text-ink">{event.title}</Text>
                  <Text className="mt-0.5 font-inter text-sm text-muted">{event.meta}</Text>
                </View>
              </View>
            );
          }
          const mine = item.from === "me";
          return (
            <View className={mine ? "items-end" : "items-start"}>
              <View className={`max-w-[78%] rounded-3xl px-4 py-3 ${mine ? "bg-brand" : "bg-white"}`}>
                <Text className={`font-inter text-base leading-6 ${mine ? "text-white" : "text-ink"}`}>
                  {item.text}
                </Text>
              </View>
              <Text className="mt-1 font-inter text-xs text-muted">{item.time}</Text>
            </View>
          );
        }}
      />

      <View className="mx-6 flex-row items-center gap-3">
        <TextInput
          value={draft}
          onChangeText={setDraft}
          onSubmitEditing={send}
          placeholder={`Message ${first}`}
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