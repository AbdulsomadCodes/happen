import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Heart, Lock, MoreHorizontal } from "lucide-react-native";
import { EVENT_INFO, MY_INTERESTS, getPerson } from "../../../lib/people";

type Status = "none" | "sent" | "connected";

export default function PersonProfile() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = getPerson(id ?? "");
  const [status, setStatus] = useState<Status>(person?.connected ? "connected" : "none");
  const [saved, setSaved] = useState(false);

  if (!person) {
    return (
      <View className="flex-1 items-center justify-center bg-surface px-6" style={{ paddingTop: insets.top }}>
        <Text className="font-inter-semibold text-base text-ink">This person could not be found.</Text>
        <Pressable onPress={() => router.back()} className="mt-4">
          <Text className="font-inter-semibold text-base text-brand">Go back</Text>
        </Pressable>
      </View>
    );
  }

  const first = person.name.split(" ")[0];
  const event = EVENT_INFO.afro;

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-between px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Pressable
          onPress={() => router.push({ pathname: "/social/actions/[id]", params: { id: person.id } })}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <MoreHorizontal size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
      >
        <View className="mt-4 items-center">
          <Image source={person.photo} style={{ width: 160, height: 160, borderRadius: 80 }} contentFit="cover" />
          <Text className="mt-5 font-inter-bold text-4xl tracking-tight text-ink">{person.name}</Text>
          {person.city && person.since ? (
            <Text className="mt-1 font-inter text-base text-muted">
              {person.city} · on HAPPEN since {person.since}
            </Text>
          ) : null}
          {person.bio ? (
            <Text className="mt-4 text-center font-inter text-base leading-6 text-ink">{person.bio}</Text>
          ) : null}
        </View>

        <Text className="mt-8 font-inter-bold text-base text-ink">Interests</Text>
        <View className="mt-3 flex-row flex-wrap gap-2">
          {person.interests.map((i) => {
            const shared = MY_INTERESTS.includes(i);
            return (
              <View
                key={i}
                className={`rounded-full px-4 py-2 ${shared ? "bg-lime" : "bg-field"}`}
              >
                <Text className={`font-inter-semibold text-sm ${shared ? "text-ink" : "text-muted"}`}>{i}</Text>
              </View>
            );
          })}
        </View>
        <Text className="mt-2 font-inter text-xs text-muted">Highlighted: interests you share</Text>

        <Text className="mt-6 font-inter-bold text-base text-ink">You’re both going to</Text>
        <View className="mt-3 flex-row items-center gap-4 rounded-3xl bg-white p-3">
          <Image source={event.image} style={{ width: 72, height: 72, borderRadius: 16 }} contentFit="cover" />
          <View className="flex-1">
            <Text className="font-inter-bold text-base text-ink">{event.title}</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">{event.meta}</Text>
            {/* TEMPORARY: price is fixed until event pricing is in the store */}
            <Text className="mt-1 font-inter-bold text-sm text-ink">From ₦15,000</Text>
          </View>
          <Pressable onPress={() => setSaved((s) => !s)} className="h-10 w-10 items-center justify-center">
            <Heart size={24} color="#13111C" strokeWidth={2} fill={saved ? "#13111C" : "none"} />
          </Pressable>
        </View>

        <View className="mt-4 flex-row items-center gap-2 self-center rounded-full bg-field px-4 py-2">
          <Lock size={14} color="#5E5A74" strokeWidth={2} />
          <Text className="font-inter-semibold text-xs text-muted">Attended events are hidden by {first}</Text>
        </View>
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        {status === "none" ? (
          <Pressable
            onPress={() => setStatus("sent")}
            className="h-14 items-center justify-center rounded-full bg-brand"
          >
            <Text className="font-inter-bold text-base text-white">Send connection request</Text>
          </Pressable>
        ) : null}

        {status === "sent" ? (
          <>
            <Pressable
              onPress={() => setStatus("none")}
              className="h-14 items-center justify-center rounded-full border-2 border-line"
            >
              <Text className="font-inter-bold text-base text-ink">Request sent · Cancel</Text>
            </Pressable>
            <Text className="mt-3 text-center font-inter text-sm text-muted">
              We’ll tell you when {first} accepts. Messaging opens then.
            </Text>
          </>
        ) : null}

        {status === "connected" ? (
          <Pressable
            onPress={() => router.push({ pathname: "/social/chat/[id]", params: { id: person.id } })}
            className="h-14 items-center justify-center rounded-full bg-lime"
          >
            <Text className="font-inter-bold text-base text-ink">Message {first}</Text>
          </Pressable>
        ) : null}

        {status === "none" ? (
          <Text className="mt-3 text-center font-inter text-sm text-muted">
            Messaging opens once {first} accepts.
          </Text>
        ) : null}
      </View>
    </View>
  );
}