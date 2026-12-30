import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function ProgressBar({ step, total = 4, label }: { step: number; total?: number; label: string }) {
  return (
    <View className="mt-6">
      <View className="flex-row gap-2">
        {Array.from({ length: total }).map((_, i) => (
          <View key={i} className={`h-1.5 flex-1 rounded-full ${i < step ? "bg-brand" : "bg-hairline"}`} />
        ))}
      </View>
      <Text className="mt-3 font-inter text-sm text-muted">
        Step {step} of {total} · {label}
      </Text>
    </View>
  );
}

export function StepBottomBar({
  bottom,
  price,
  sub,
  cta,
  disabled,
  onPress,
}: {
  bottom: number;
  price: string;
  sub: string;
  cta: string;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <View
      className="absolute left-4 right-4 flex-row items-center justify-between rounded-full bg-tabbar px-6 py-3"
      style={{ bottom: bottom + 8 }}
    >
      <View>
        <Text className="font-inter-bold text-xl text-white">{price}</Text>
        <Text className="font-inter text-xs text-white/70">{sub}</Text>
      </View>
      <Pressable
        disabled={disabled}
        onPress={onPress}
        className={`h-14 items-center justify-center rounded-full px-8 ${disabled ? "bg-field" : "bg-lime"}`}
      >
        <Text className="font-inter-bold text-base text-ink">{cta}</Text>
      </Pressable>
    </View>
  );
}