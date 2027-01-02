import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, Clock, RefreshCw } from "lucide-react-native";
import { Button } from "../../components/Button";

export default function PaymentPending() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 24, paddingBottom: insets.bottom + 16 }}>
      <View className="flex-1 items-center justify-center px-8">
        <View className="h-20 w-20 items-center justify-center rounded-3xl bg-field">
          <Clock size={28} color="#13111C" strokeWidth={2} />
        </View>
        <Text className="mt-6 text-center font-inter-bold text-3xl tracking-tight text-ink">
          Payment received. Your ticket is on its way.
        </Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          We’re generating your ticket. You don’t need to pay again.
        </Text>

        <View className="mt-8 flex-row items-start gap-3 rounded-2xl bg-tint p-4">
          <RefreshCw size={18} color="#6A12DA" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-brand">
            Retrying automatically. We’ll notify you when it’s ready.
          </Text>
        </View>

        <Text className="mt-6 font-inter text-sm text-muted">Order {id}</Text>
      </View>

      <View className="gap-3 px-6">
        <Button
          title="Notify me"
          variant="outline"
          onPress={() => {}} /* TEMPORARY: register for a push notification */
        />
        <Pressable onPress={() => {}} className="items-center py-2">
          <Text className="font-inter text-base text-muted underline">Contact support</Text>
        </Pressable>
      </View>
    </View>
  );
}