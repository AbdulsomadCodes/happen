import { Text, View } from "react-native";
import { Calendar, MapPin } from "lucide-react-native";
import { Skeleton } from "./Skeleton";
import { useIsDark } from "../lib/theme";

export function EventSkeleton() {
  const dark = useIsDark();
  const icon = dark ? "#F7F5FB" : "#13111C";

  return (
    <View className="flex-1 bg-surface">
      <Skeleton height={330} radius={0} />

      <View className="-mt-6 flex-1 rounded-t-[32px] bg-surface px-6 pt-8">
        <Skeleton width="85%" height={32} radius={10} />
        <Skeleton width="55%" height={32} radius={10} style={{ marginTop: 8 }} />

        <View className="mt-5 flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-2xl bg-field">
            <Calendar size={18} color={icon} strokeWidth={2} />
          </View>
          <Text className="font-inter-bold text-base text-ink">Sat 14 Dec · 20:00</Text>
        </View>
        <View className="mt-3 flex-row items-center gap-3">
          <View className="h-10 w-10 items-center justify-center rounded-2xl bg-field">
            <MapPin size={18} color={icon} strokeWidth={2} />
          </View>
          <Text className="font-inter-bold text-base text-ink">Harbour Terrace, Victoria Island</Text>
        </View>

        <Skeleton height={64} radius={20} style={{ marginTop: 24 }} />
        <Skeleton width="90%" height={12} radius={6} style={{ marginTop: 24 }} />
        <Skeleton width="70%" height={12} radius={6} style={{ marginTop: 10 }} />
      </View>
    </View>
  );
}