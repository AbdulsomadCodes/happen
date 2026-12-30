import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertTriangle, ChevronLeft } from "lucide-react-native";
import { Button } from "../../components/Button";
import { goBack } from "../../lib/navigation";

export default function Failed() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }}>
      <View className="px-6">
        <Pressable
          onPress={() => goBack("/payment")}
          className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <View className="h-20 w-20 items-center justify-center rounded-3xl bg-[#FDE4E4]">
          <AlertTriangle size={34} color="#C62828" strokeWidth={2} />
        </View>
        <Text className="mt-8 text-center font-inter-bold text-3xl tracking-tight text-ink">
          Your payment didn’t go through
        </Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          Your bank declined it. You haven’t been charged. Your selection is saved.
        </Text>
      </View>

      <View className="gap-3 px-6">
        <Button title="Try again" onPress={() => router.replace("/payment")} />
        <Button title="Use another method" variant="outline" onPress={() => router.push("/payment/add")} />
        <Pressable onPress={() => router.push("/#")} className="items-center py-2">
          <Text className="font-inter text-sm text-muted underline">Need help? Contact support</Text>
        </Pressable>
      </View>
    </View>
  );
}