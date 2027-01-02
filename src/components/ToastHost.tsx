import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check } from "lucide-react-native";
import { hideToast, useToast } from "../lib/toast";

export function ToastHost() {
  const insets = useSafeAreaInsets();
  const toast = useToast();
  if (!toast) return null;

  return (
    <View
      pointerEvents="box-none"
      style={{ position: "absolute", left: 24, right: 24, bottom: insets.bottom + 96 }}
    >
      <View className="flex-row items-center gap-3 rounded-3xl bg-night px-5 py-4">
        <View className="h-7 w-7 items-center justify-center rounded-full bg-lime">
          <Check size={16} color="#0B0812" strokeWidth={3} />
        </View>
        <Text className="flex-1 font-inter-semibold text-sm text-white">{toast.message}</Text>
        {toast.actionLabel ? (
          <Pressable
            onPress={() => {
              toast.onAction?.();
              hideToast();
            }}
          >
            <Text className="font-inter-bold text-sm text-white underline">{toast.actionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}