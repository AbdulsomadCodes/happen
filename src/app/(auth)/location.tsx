import { Image, Text, View } from "react-native";
import { router } from "expo-router";
import * as Location from "expo-location";
import { MapPin } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthHeader } from "../../components/AuthHeader";
import { Button } from "../../components/Button";

const mapImg = require("../../../assets/images/map-illustration.png");

export default function LocationStep() {
  const insets = useSafeAreaInsets();

  const allow = async () => {
    try {
      await Location.requestForegroundPermissionsAsync();
    } catch {
      // Permission failed or was denied: continue and let the user pick a city.
    }
    router.push("/(auth)/interests");
  };

  return (
    <View className="flex-1 bg-surface">
      <AuthHeader step={1} onSkip={() => router.push("/(auth)/interests")} />

      <View className="flex-1 px-6 pt-6">
        <Image
          source={mapImg}
          style={{ width: "100%", height: 300, borderRadius: 24 }}
          resizeMode="cover"
        />
        <Text className="mt-8 font-inter-bold text-4xl leading-[44px] tracking-tight text-ink">
          See what’s on near you
        </Text>
        <Text className="mt-3 font-inter text-base leading-6 text-muted">
          We use your location to show events in your city and how far away they are. You can
          change city any time.
        </Text>
      </View>

      <View className="gap-3 px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button
          title="Allow location"
          onPress={allow}
          icon={<MapPin size={20} color="#13111C" strokeWidth={2} />}
        />
        <Button
          title="Choose my city instead"
          variant="outline"
          onPress={() => router.push("/(auth)/city")}
        />
      </View>
    </View>
  );
}