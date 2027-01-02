import { Pressable, Text, View } from "react-native";
import { AlertTriangle } from "lucide-react-native";

type Props = { title: string; body?: string; onRetry?: () => void };

export function ErrorBanner({ title, body, onRetry }: Props) {
  return (
    <View className="flex-row items-start gap-3 rounded-3xl p-4" style={{ backgroundColor: "#FDE3E1" }}>
      <AlertTriangle size={20} color="#C62828" strokeWidth={2} />
      <View className="flex-1">
        <Text className="font-inter-bold text-sm" style={{ color: "#C62828" }}>{title}</Text>
        {body ? (
          <Text className="mt-0.5 font-inter text-sm" style={{ color: "#C62828" }}>{body}</Text>
        ) : null}
      </View>
      {onRetry ? (
        <Pressable onPress={onRetry}>
          <Text className="font-inter-bold text-sm underline" style={{ color: "#C62828" }}>Retry</Text>
        </Pressable>
      ) : null}
    </View>
  );
}