import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, MoreHorizontal, X } from "lucide-react-native";
import { PAYMENTS } from "../../../lib/payments";
import { useInk } from "../../../components/Row";

export default function PaymentActions() {
  const insets = useSafeAreaInsets();
  const ink = useInk();
  const { id } = useLocalSearchParams<{ id: string }>();
  const method = PAYMENTS.find((p) => p.id === id);
  const close = () => router.back();

  return (
    <View className="flex-1 justify-end">
      <Pressable onPress={close} className="absolute inset-0" style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }} />

      <View className="rounded-t-[32px] bg-surface px-6 pt-3" style={{ paddingBottom: insets.bottom + 16 }}>
        <View className="mb-4 h-1 w-12 self-center rounded-full bg-line" />

        <View className="flex-row items-center justify-between py-2">
          <View className="flex-1 flex-row items-center gap-3">
            <Text className="font-inter-bold text-base text-ink">{method?.title ?? "Payment method"}</Text>
            {method?.expired ? (
              <View className="rounded-md px-2 py-0.5" style={{ backgroundColor: "#FDE3E1" }}>
                <Text className="font-inter-bold text-xs text-danger">Expired</Text>
              </View>
            ) : null}
          </View>
          <Pressable onPress={close} className="h-10 w-10 items-center justify-center rounded-full bg-field">
            <X size={18} color={ink} strokeWidth={2} />
          </Pressable>
        </View>
        <Text className="font-inter text-sm text-muted">{method?.sub}</Text>

        <View className="mt-5 border-t border-hairline">
          <Pressable onPress={close} /* TEMPORARY: save default in payments store */ className="flex-row items-center gap-4 border-b border-hairline py-4">
            <Check size={22} color={ink} strokeWidth={2} />
            <View className="flex-1">
              <Text className="font-inter-semibold text-base text-ink">Make default</Text>
              <Text className="mt-0.5 font-inter text-sm text-muted">Use this card first at checkout</Text>
            </View>
          </Pressable>
          <Pressable onPress={close} /* TEMPORARY: remove from payments store */ className="flex-row items-center gap-4 py-4">
            <X size={22} color="#C62828" strokeWidth={2} />
            <View className="flex-1">
              <Text className="font-inter-semibold text-base text-danger">Remove card</Text>
              <Text className="mt-0.5 font-inter text-sm text-muted">You can add it again any time</Text>
            </View>
          </Pressable>
        </View>

        <Pressable onPress={close} className="mt-4 items-center py-3">
          <Text className="font-inter-bold text-base text-ink underline">Cancel</Text>
        </Pressable>
      </View>
    </View>
  );
} 