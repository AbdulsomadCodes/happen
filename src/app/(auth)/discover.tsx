import { Text, View } from "react-native";

export default function Discover() {
  return (
    <View className="flex-1 items-center justify-center bg-surface">
      <Text className="font-inter-bold text-2xl text-ink">Discover</Text>
      <Text className="mt-2 font-inter text-base text-muted">Next step</Text>
    </View>
  );
}