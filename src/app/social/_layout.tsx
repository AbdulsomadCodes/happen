import { Stack } from "expo-router";

export default function SocialLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="actions/[id]"
        options={{ presentation: "transparentModal", animation: "fade" }}
      />
      <Stack.Screen
        name="visibility/[id]"
        options={{ presentation: "transparentModal", animation: "fade" }}
      />

      <Stack.Screen
       name="block/[id]"
       options={{ presentation: "transparentModal", animation: "fade" }}
/>
    </Stack>
  );
}