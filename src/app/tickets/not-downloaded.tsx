import { Pressable, Text, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Download, RefreshCw, WifiOff } from "lucide-react-native";
import { Button } from "../../components/Button";

export default function NotDownloaded() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      {/* Header */}
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Your tickets</Text>
      </View>

      {/* Offline banner */}
      <View className="mx-6 mt-5 flex-row items-center gap-3 rounded-2xl bg-night px-4 py-3">
        <WifiOff size={18} color="#FFFFFF" strokeWidth={2} />
        <Text className="flex-1 font-inter text-sm text-white">
          <Text className="font-inter-bold text-white">You’re offline.</Text> Showing what’s saved on this phone.
        </Text>
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <View className="h-20 w-20 items-center justify-center rounded-3xl bg-field">
          <Download size={30} color="#13111C" strokeWidth={2} />
        </View>
        <Text className="mt-6 text-center font-inter-bold text-2xl text-ink">
          This ticket isn’t on this phone yet
        </Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          Connect once to download it. After that it opens without internet.
        </Text>

        <View className="mt-8 w-full items-center rounded-2xl bg-white p-5">
          <Text className="font-inter text-sm text-muted">At the door? Show this with your ID</Text>
          <Text className="mt-1 font-inter-bold text-lg text-ink">Order {id}</Text>
        </View>
      </View>

      <View className="px-6">
        <Pressable
          onPress={() => router.replace("/tickets")}
          className="h-14 flex-row items-center justify-center gap-2 rounded-full bg-lime"
        >
          <RefreshCw size={18} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-bold text-base text-ink">Try again</Text>
        </Pressable>
      </View>
    </View>
  );
}