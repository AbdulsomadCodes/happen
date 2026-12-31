import { View } from "react-native";

export function Radio({ active }: { active: boolean }) {
  return (
    <View
      className={`h-6 w-6 items-center justify-center rounded-full border-2 ${
        active ? "border-brand" : "border-line"
      }`}
    >
      {active ? <View className="h-3 w-3 rounded-full bg-brand" /> : null}
    </View>
  );
}