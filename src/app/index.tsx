import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { Wordmark } from "../components/Wordmark";

// Set to true to jump straight to the QR screen for testing
const TESTING_QR = false;

const splashBg = require("../../assets/images/splash.png");

export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => {
      if (TESTING_QR) {
        router.replace({ pathname: "/tickets/qr", params: { id: "HTK-TEST" } });
      } else {
        router.replace("/(auth)/intro");
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center bg-night">
      {/* Full-screen photo */}
      <Image
        source={splashBg}
        style={StyleSheet.absoluteFill}
        contentFit="cover"
      />

      {/* Brand gradient: purple at the top, night at the bottom */}
      <LinearGradient
        colors={[
          "rgba(106, 18, 218, 0.45)",
          "rgba(11, 8, 18, 0.25)",
          "rgba(11, 8, 18, 0.85)",
        ]}
        locations={[0, 0.5, 1]}
        style={StyleSheet.absoluteFill}
      />

      <Wordmark light size={64} />
    </View>
  );
}