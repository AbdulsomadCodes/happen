import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { AlertTriangle, X } from "lucide-react-native";

export default function DeleteDialog() {
  const close = () => router.back();

  return (
    <View className="flex-1 items-center justify-center px-8">
      <Pressable onPress={close} className="absolute inset-0" style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }} />

      <View className="w-full rounded-3xl bg-card p-6" style={{ shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 24, elevation: 8 }}>
        <View className="flex-row items-start justify-between">
          <View className="h-14 w-14 items-center justify-center rounded-2xl" style={{ backgroundColor: "#FDE3E1" }}>
            <AlertTriangle size={24} color="#C62828" strokeWidth={2} />
          </View>
          <Pressable onPress={close} className="h-10 w-10 items-center justify-center rounded-full bg-field">
            <X size={18} color="#5E5A74" strokeWidth={2} />
          </Pressable>
        </View>

        <Text className="mt-5 font-inter-bold text-2xl text-ink">Delete your account?</Text>
        <Text className="mt-2 font-inter text-base leading-6 text-muted">
          You have 2 upcoming tickets. Deleting removes them, your connections and messages. This can’t be undone.
        </Text>

        <Pressable
          onPress={() => router.replace("/(auth)/sign-in")} /* TEMPORARY: call delete API first */
          className="mt-6 h-14 items-center justify-center rounded-full bg-[#F0525A]"
        >
          <Text className="font-inter-bold text-base text-white">Delete account</Text>
        </Pressable>
        <Pressable onPress={close} className="mt-4 items-center py-2">
          <Text className="font-inter-bold text-base text-ink underline">Keep my account</Text>
        </Pressable>
      </View>
    </View>
  );
}