import { Pressable, Text } from "react-native";

export function Chip({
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
      className={`h-12 items-center justify-center rounded-full border-2 px-6 ${
        active ? "border-lime bg-lime" : "border-line bg-white"
      }`}
    >
      <Text className="font-inter-semibold text-base text-ink">{label}</Text>
    </Pressable>
  );
}