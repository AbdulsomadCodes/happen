import "../global.css";
import { useEffect } from "react";
import { View } from "react-native";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { vars } from "nativewind";
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  Inter_700Bold,
} from "@expo-google-fonts/inter";
import { useIsDark } from "../lib/theme";

SplashScreen.preventAutoHideAsync();

const LIGHT = {
  "--surface": "247 245 251",
  "--ink": "19 17 28",
  "--muted": "94 90 116",
  "--field": "239 237 246",
  "--hairline": "227 223 238",
  "--line": "142 137 166",
  "--card": "255 255 255",
   "--tint": "243 238 253",
};

const DARK = {
  "--surface": "11 8 18",
  "--ink": "247 245 251",
  "--muted": "207 198 230",
  "--field": "26 11 46",
  "--hairline": "51 16 107",
  "--line": "142 137 166",
  "--card": "26 11 46",
    "--tint": "45 20 80",
};

export default function RootLayout() {
  const dark = useIsDark();

  const [fontsLoaded, fontError] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded || fontError) {
      SplashScreen.hideAsync();
    }
  }, [fontsLoaded, fontError]);

  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <View style={[{ flex: 1 }, vars(dark ? DARK : LIGHT)]}>
      <StatusBar style={dark ? "light" : "dark"} />
      <Stack screenOptions={{ headerShown: false }} />
    </View>
  );
}