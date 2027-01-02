import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { X } from "lucide-react-native";
import { getPerson } from "../../../lib/people";

export default function BlockDialog() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = getPerson(id ?? "");
  const first = person?.name.split(" ")[0] ?? "them";
  const close = () => router.back();

  const block = () => {
    // TEMPORARY: call your blocks API here before leaving the page
    router.replace("/connect");
  };

  return (
    <View className="flex-1 items-center justify-center px-8">
      <Pressable onPress={close} className="absolute inset-0" style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }} />

      <View className="w-full rounded-3xl bg-card p-6" style={{ shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 24, elevation: 8 }}>
        <View className="flex-row items-start justify-between">
          <Text className="font-inter-bold text-2xl text-ink">Block {first}?</Text>
          <Pressable onPress={close} className="h-10 w-10 items-center justify-center rounded-full bg-field">
            <X size={18} color="#5E5A74" strokeWidth={2} />
          </Pressable>
        </View>

        <Text className="mt-3 font-inter text-base leading-6 text-muted">
          They won’t be able to see your profile, find you in Who’s going, or contact you. They won’t be told.
        </Text>

        <Pressable onPress={block} className="mt-6 h-14 items-center justify-center rounded-full bg-[#F0525A]">
          <Text className="font-inter-bold text-base text-white">Block</Text>
        </Pressable>
        <Pressable onPress={close} className="mt-4 items-center py-2">
          <Text className="font-inter-bold text-base text-ink underline">Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
}