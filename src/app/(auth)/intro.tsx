import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Button } from "../../components/Button";
import { Wordmark } from "../../components/Wordmark";

const foodImg = require("../../../assets/images/event-food.png");
const jazzImg = require("../../../assets/images/event-jazz.png");
const afroImg = require("../../../assets/images/event-afrobeats.png");
const avatars = [
  require("../../../assets/images/avatar-ada.png"),
  require("../../../assets/images/avatar-tunde.png"),
  require("../../../assets/images/avatar-tunde-2.png"),
];

export default function Intro() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-surface"
      style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}
    >
      <View className="items-center">
        <Wordmark size={34} />
      </View>

      <View className="mt-6 h-[330px] items-center justify-center">
        <Image
          source={foodImg}
          style={[styles.side, { left: -16, transform: [{ rotate: "-8deg" }] }]}
        />
        <Image
          source={jazzImg}
          style={[styles.side, { right: -16, transform: [{ rotate: "8deg" }] }]}
        />

        <View style={styles.card}>
          <Image source={afroImg} style={StyleSheet.absoluteFill} resizeMode="cover" />
          <LinearGradient
            colors={["rgba(11,8,18,0)", "rgba(11,8,18,0.95)"]}
            style={styles.fade}
          />

          <View className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1.5">
            <Text className="font-inter-bold text-sm text-ink">Tonight</Text>
          </View>

          <View className="absolute bottom-5 left-4 right-4">
            <View className="flex-row items-center">
              {avatars.map((src, i) => (
                <Image key={i} source={src} style={[styles.avatar, { marginLeft: i === 0 ? 0 : -10 }]} />
              ))}
              <View style={[styles.avatar, styles.more, { marginLeft: -10 }]}>
                <Text className="font-inter-bold text-[10px] text-ink">+38</Text>
              </View>
            </View>
            <Text className="mt-3 font-inter-bold text-2xl leading-7 text-white">
              Afrobeats{"\n"}on the Roof
            </Text>
            <Text className="mt-2 font-inter text-sm text-white/80">
              Sat 20:00 · Victoria{"\n"}Island
            </Text>
          </View>
        </View>
      </View>

      <View className="mt-8 px-6">
        <Text className="text-center font-inter-bold text-4xl leading-[44px] tracking-tight text-ink">
          Discover what’s{"\n"}happening.
        </Text>
        <Text className="mt-4 px-2 text-center font-inter text-base leading-6 text-muted">
          Find events in your city, get tickets in a{"\n"}few taps and meet the people who’ll{"\n"}be there.
        </Text>
      </View>

      <View className="flex-1" />

      <View className="gap-4 px-6">
        <Button title="Get started" onPress={() => router.push("/(auth)/sign-up")} />
        <Pressable onPress={() => router.push("/(auth)/sign-in")} className="items-center py-2">
          <Text className="font-inter-semibold text-base text-ink underline">
            I already have an account
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  side: { position: "absolute", top: 40, width: 110, height: 250, borderRadius: 24 },
  card: {
    width: 220,
    height: 300,
    borderRadius: 40,
    overflow: "hidden",
    backgroundColor: "#0B0812",
  },
  fade: { position: "absolute", left: 0, right: 0, bottom: 0, height: 170 },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: "#FFFFFF",
  },
  more: { backgroundColor: "#F0525A", alignItems: "center", justifyContent: "center" },
});