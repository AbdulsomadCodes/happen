import { Text, View } from "react-native";
import { WifiOff } from "lucide-react-native";

export function OfflineBanner({ savedAgo }: { savedAgo: string }) {
  return (
    <View className="flex-row items-center gap-3 rounded-3xl bg-night px-5 py-4">
      <WifiOff size={20} color="#FFFFFF" strokeWidth={2} />
      <Text className="flex-1 font-inter text-sm leading-5 text-white">
        <Text className="font-inter-bold text-white">You’re offline.</Text> Showing what was saved {savedAgo}.
      </Text>
    </View>
  );
}