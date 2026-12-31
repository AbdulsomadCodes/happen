import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertTriangle, ChevronLeft, Clock, Heart, Moon, Sun, Ticket } from "lucide-react-native";
import { getPerson } from "../lib/people";
import { toggleTheme, useIsDark } from "../lib/theme";

type Note =
  | { id: string; kind: "start"; title: string; body: string; time: string; unread: boolean }
  | { id: string; kind: "accepted"; personId: string; body: string; time: string; unread: boolean }
  | { id: string; kind: "changed"; body: string; time: string }
  | { id: string; kind: "payment"; body: string; time: string }
  | { id: string; kind: "onsale"; body: string; time: string };

// TEMPORARY: mock notifications. Replace with your notifications API.
const TODAY: Note[] = [
  { id: "n1", kind: "start", title: "Jazz & Blues Night", body: " starts in 3 hours. Your tickets are saved offline.", time: "2h", unread: true },
  { id: "n2", kind: "accepted", personId: "kemi", body: " accepted your request. Say hello before the event.", time: "4h", unread: true },
];

const THIS_WEEK: Note[] = [
  { id: "n3", kind: "changed", body: "Founders After Hours has changed: new start time 21:00.", time: "Tue" },
  { id: "n4", kind: "payment", body: "Payment confirmed: 2 tickets for Afrobeats on the Roof.", time: "Mon" },
  { id: "n5", kind: "onsale", body: "Tickets for Laugh Out Lagos, which you saved, are on sale now.", time: "Mon" },
];

// Bold name in the middle of a sentence, using the first part of the text as the bold part
function Row({ note }: { note: Note }) {
  let icon: React.ReactNode;
  let unread = false;
  let lead = "";
  let rest = "";

  if (note.kind === "start") {
    unread = note.unread;
    lead = note.title;
    rest = note.body;
    icon = (
      <View className="h-12 w-12 items-center justify-center rounded-2xl bg-lime">
        <Clock size={22} color="#0B0812" strokeWidth={2} />
      </View>
    );
  } else if (note.kind === "accepted") {
    unread = note.unread;
    const p = getPerson(note.personId);
    lead = p?.name ?? "Someone";
    rest = note.body;
    icon = p ? (
      <View className="rounded-full border-2 border-lime p-[1px]">
        <Image source={p.photo} style={{ width: 44, height: 44, borderRadius: 22 }} contentFit="cover" />
      </View>
    ) : null;
  } else if (note.kind === "changed") {
    icon = (
      <View className="h-12 w-12 items-center justify-center rounded-2xl" style={{ backgroundColor: "#FFF3D1" }}>
        <AlertTriangle size={22} color="#8A5A00" strokeWidth={2} />
      </View>
    );
  } else if (note.kind === "payment") {
    icon = (
      <View className="h-12 w-12 items-center justify-center rounded-2xl bg-field">
        <Ticket size={22} color="#13111C" strokeWidth={2} />
      </View>
    );
  } else {
    icon = (
      <View className="h-12 w-12 items-center justify-center rounded-2xl bg-tint">
        <Heart size={22} color="#6A12DA" strokeWidth={2} />
      </View>
    );
  }

  const time = note.time;

  return (
    <Pressable onPress={() => {}} className="flex-row items-center gap-4 py-4">
      {icon}
      <Text className="flex-1 font-inter text-base leading-6 text-ink">
        {lead ? <Text className="font-inter-bold text-ink">{lead}</Text> : null}
        {note.kind === "changed" || note.kind === "payment" || note.kind === "onsale" ? (
          <Text className="font-inter text-ink">{note.body}</Text>
        ) : (
          <Text className="font-inter text-ink">{rest}</Text>
        )}
      </Text>
      <View className="items-end gap-2">
        <Text className="font-inter text-xs text-muted">{time}</Text>
        {unread ? <View className="h-2.5 w-2.5 rounded-full bg-brand" /> : null}
      </View>
    </Pressable>
  );
}

export default function Notifications() {
  const insets = useSafeAreaInsets();
  const dark = useIsDark();

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color={dark ? "#F7F5FB" : "#13111C"} strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Notifications</Text>
        <Pressable
          onPress={toggleTheme}
          className="absolute right-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          {dark ? (
            <Sun size={22} color="#F7F5FB" strokeWidth={2} />
          ) : (
            <Moon size={22} color="#13111C" strokeWidth={2} />
          )}
        </Pressable>
      </View>

      <ScrollView
        className="mt-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
      >
        <Text className="font-inter-semibold text-xs uppercase tracking-widest text-muted">Today</Text>
        {TODAY.map((n) => (
          <View key={n.id} className="border-b border-hairline">
            <Row note={n} />
          </View>
        ))}

        <Text className="mt-6 font-inter-semibold text-xs uppercase tracking-widest text-muted">This week</Text>
        {THIS_WEEK.map((n) => (
          <View key={n.id} className="border-b border-hairline">
            <Row note={n} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}