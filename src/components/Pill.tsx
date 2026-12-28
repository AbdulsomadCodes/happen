import { Pressable, Text } from "react-native";

export function Pill({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      className={`h-11 items-center justify-center rounded-full border-2 px-5 ${
        active ? "border-ink bg-ink" : "border-line bg-white"
      }`}
    >
      <Text className={`font-inter-semibold text-sm ${active ? "text-white" : "text-ink"}`}>
        {label}
      </Text>
    </Pressable>
  );
}