import { Text, View } from "react-native";
import { MapPin } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Skeleton } from "./Skeleton";
import { useIsDark } from "../lib/theme";

export function HomeSkeleton({ city = "Lagos" }: { city?: string }) {
  const insets = useSafeAreaInsets();
  const dark = useIsDark();

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12, paddingHorizontal: 24 }}>
      <View className="flex-row items-center justify-between">
        <View className="h-12 flex-row items-center gap-2 rounded-full bg-field px-4">
          <MapPin size={18} color={dark ? "#F7F5FB" : "#13111C"} strokeWidth={2} />
          <Text className="font-inter-bold text-base text-ink">{city}</Text>
        </View>
        <Skeleton width={48} height={48} radius={24} />
      </View>

      <View className="mt-6 gap-3">
        <Skeleton width="40%" height={14} radius={7} />
        <Skeleton width="80%" height={30} radius={10} />
      </View>

      <View className="mt-6 flex-row gap-2.5">
        <Skeleton width={110} height={40} radius={20} />
        <Skeleton width={80} height={40} radius={20} />
        <Skeleton width={90} height={40} radius={20} />
      </View>

      <Skeleton height={300} radius={32} style={{ marginTop: 24 }} />

      <View className="mt-6 flex-row gap-4">
        <Skeleton width="48%" height={140} radius={24} />
        <Skeleton width="48%" height={140} radius={24} />
      </View>
    </View>
  );
}