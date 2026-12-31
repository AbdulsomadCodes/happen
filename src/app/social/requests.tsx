import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, ShieldCheck, X } from "lucide-react-native";
import { REQUESTS } from "../../lib/people";

export default function Requests() {
  const insets = useSafeAreaInsets();
  const [items, setItems] = useState(REQUESTS);
  const remove = (id: string) => setItems((list) => list.filter((r) => r.id !== id));

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Requests</Text>
      </View>

      <ScrollView className="mt-6" contentContainerStyle={{ paddingHorizontal: 24 }}>
        <Text className="font-inter-semibold text-xs uppercase tracking-widest text-muted">
          Received · {items.length}
        </Text>

        <View className="mt-3 rounded-3xl bg-white">
          {items.map((r, i) => (
            <View
              key={r.id}
              className={`flex-row items-center gap-3 p-4 ${i < items.length - 1 ? "border-b border-hairline" : ""}`}
            >
              <Image source={r.photo} style={{ width: 52, height: 52, borderRadius: 26 }} contentFit="cover" />
              <View className="flex-1">
                <Text className="font-inter-bold text-base text-ink">{r.name}</Text>
                <Text className="mt-0.5 font-inter text-sm text-muted">{r.note}</Text>
              </View>
              <Pressable onPress={() => remove(r.id)} className="h-10 items-center justify-center rounded-full bg-lime px-4">
                <Text className="font-inter-bold text-sm text-ink">Accept</Text>
              </Pressable>
              <Pressable onPress={() => remove(r.id)} className="h-10 w-10 items-center justify-center rounded-full bg-field">
                <X size={16} color="#13111C" strokeWidth={2} />
              </Pressable>
            </View>
          ))}
        </View>

        <View className="mt-6 flex-row items-start gap-3">
          <ShieldCheck size={16} color="#5E5A74" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-muted">
            People can only message you after you accept. Change who can send requests in Privacy.
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}