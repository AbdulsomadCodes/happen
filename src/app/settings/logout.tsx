import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { User, X } from "lucide-react-native";
import { Button } from "../../components/Button";

export default function LogoutDialog() {
  const close = () => router.back();

  return (
    <View className="flex-1 items-center justify-center px-8">
      <Pressable onPress={close} className="absolute inset-0" style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }} />

      <View className="w-full rounded-3xl bg-card p-6" style={{ shadowColor: "#000", shadowOpacity: 0.15, shadowRadius: 24, elevation: 8 }}>
        <View className="flex-row items-start justify-between">
          <View className="h-14 w-14 items-center justify-center rounded-2xl bg-tint">
            <User size={24} color="#6A12DA" strokeWidth={2} />
          </View>
          <Pressable onPress={close} className="h-10 w-10 items-center justify-center rounded-full bg-field">
            <X size={18} color="#5E5A74" strokeWidth={2} />
          </Pressable>
        </View>

        <Text className="mt-5 font-inter-bold text-2xl text-ink">Log out of HAPPEN?</Text>
        <Text className="mt-2 font-inter text-base leading-6 text-muted">
          Your tickets stay saved on this phone and work offline. Log in again with your number.
        </Text>

        <View className="mt-6">
          <Button
            title="Log out"
            onPress={() => router.replace("/(auth)/sign-in")} /* TEMPORARY: clear session first */
          />
        </View>
        <Pressable onPress={close} className="mt-4 items-center py-2">
          <Text className="font-inter-bold text-base text-ink underline">Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
}