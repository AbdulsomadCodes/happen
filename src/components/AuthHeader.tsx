import { Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { goBack } from "../lib/navigation";

type Props = {
  step?: number;
  total?: number;
  title?: string;
  onSkip?: () => void;
};

export function AuthHeader({ step, total = 3, title, onSkip }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View className="px-6" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-between">
        <Pressable
          onPress={() => goBack("/(auth)/intro")}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        {title ? <Text className="font-inter-semibold text-base text-ink">{title}</Text> : null}
        {onSkip ? (
          <Pressable onPress={onSkip} hitSlop={8}>
            <Text className="font-inter-semibold text-base text-ink">Skip</Text>
          </Pressable>
        ) : (
          <View className="w-12" />
        )}
      </View>

      {step ? (
        <View className="mt-5 flex-row gap-2">
          {Array.from({ length: total }).map((_, i) => (
            <View
              key={i}
              className={`h-1 flex-1 rounded-full ${i < step ? "bg-brand" : "bg-hairline"}`}
            />
          ))}
        </View>
      ) : null}
    </View>
  );
}