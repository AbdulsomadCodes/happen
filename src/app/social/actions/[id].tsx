import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ban, ChevronRight, Flag, X } from "lucide-react-native";
import { getPerson } from "../../../lib/people";

const RED = "#C62828";

export default function PersonActions() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = getPerson(id ?? "");
  const close = () => router.back();

  return (
    <View className="flex-1 justify-end">
      <Pressable
        onPress={close}
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }}
      />

      <View className="rounded-t-[32px] bg-card px-6 pt-3" style={{ paddingBottom: insets.bottom + 16 }}>
        <View className="mb-4 h-1 w-12 self-center rounded-full bg-line" />

        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            {person ? (
              <Image source={person.photo} style={{ width: 48, height: 48, borderRadius: 24 }} contentFit="cover" />
            ) : null}
            <Text className="font-inter-bold text-xl text-ink">{person?.name ?? "Person"}</Text>
          </View>
          <Pressable onPress={close} className="h-10 w-10 items-center justify-center rounded-full bg-field">
            <X size={18} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>

        <Pressable
          onPress={() => router.replace({ pathname: "/social/report/[id]", params: { id: id ?? "" } })}
          className="mt-5 flex-row items-center gap-4 border-b border-hairline py-4"
        >
          <Flag size={22} color="#13111C" strokeWidth={2} />
          <View className="flex-1">
            <Text className="font-inter-semibold text-base text-ink">Report</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">
              Tell us what happened. {person?.name.split(" ")[0] ?? "They"} won’t know it was you.
            </Text>
          </View>
          <ChevronRight size={20} color="#13111C" strokeWidth={2} />
        </Pressable>

        <Pressable
          onPress={() => router.replace({ pathname: "/social/block/[id]", params: { id: id ?? "" } })}
          className="flex-row items-center gap-4 py-4"
        >
          <Ban size={22} color={RED} strokeWidth={2} />
          <View className="flex-1">
            <Text className="font-inter-semibold text-base" style={{ color: RED }}>Block</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">
              They won’t see you or be able to contact you.
            </Text>
          </View>
          <ChevronRight size={20} color={RED} strokeWidth={2} />
        </Pressable>

        <Pressable onPress={close} className="mt-4 items-center rounded-full border-2 border-line py-4">
          <Text className="font-inter-bold text-base text-ink">Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
}