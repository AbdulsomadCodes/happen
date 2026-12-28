import { useEffect } from "react";
import { StyleSheet, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { Wordmark } from "../components/Wordmark";

const splash = require("../../assets/images/splash.png");

export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => router.replace("/(auth)/intro"), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-night">
      <Image source={splash} style={StyleSheet.absoluteFill} contentFit="cover" />
      <View style={[StyleSheet.absoluteFill, { backgroundColor: "rgba(40, 20, 110, 0.45)" }]} />
      <View className="flex-1 items-center justify-center">
        <Wordmark light size={84} />
      </View>
    </View>
  );
}