import { Pressable, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Bell, Calendar, ChevronDown, MapPin } from "lucide-react-native";
import { EmptyState } from "./EmptyState";
import { Button } from "./Button";

// TEMPORARY: the city comes from your location store
export function HomeEmptyWeek({ city = "Kigali", onShowNextWeek }: { city?: string; onShowNextWeek: () => void }) {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-between px-6">
        <Pressable className="flex-row items-center gap-2 rounded-full bg-field px-4 py-2.5">
          <MapPin size={16} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-bold text-sm text-ink">{city}</Text>
          <ChevronDown size={16} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Pressable
          onPress={() => router.push("/notifications")}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <Bell size={22} color="#13111C" strokeWidth={2} />
          <View className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-[#F0525A]" />
        </Pressable>
      </View>

      <View className="flex-1 justify-center">
        <EmptyState
          icon={(ink) => <Calendar size={28} color={ink} strokeWidth={2} />}
          title={`Nothing listed in ${city} this week yet`}
          body="New events are added every day. Try another week, or see what’s on nearby."
          primary={{ title: "Browse all categories", onPress: () => router.push("/search") }}
          secondary={{ title: "Show next week", onPress: onShowNextWeek }}
        />
      </View>
    </View>
  );
}