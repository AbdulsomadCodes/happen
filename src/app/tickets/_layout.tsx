import { Stack } from "expo-router";

export default function TicketsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="options/[id]"
        options={{ presentation: "transparentModal", animation: "fade" }}
      />
    </Stack>
  );
}