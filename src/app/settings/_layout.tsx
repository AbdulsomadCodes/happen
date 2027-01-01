import { Stack } from "expo-router";

export default function SettingsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="logout" options={{ presentation: "transparentModal", animation: "fade" }} />
      <Stack.Screen name="delete" options={{ presentation: "transparentModal", animation: "fade" }} />
      <Stack.Screen name="payment-actions/[id]" options={{ presentation: "transparentModal", animation: "fade" }} />
    </Stack>
  );
}