import { Pressable, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "lime" | "outline";
  disabled?: boolean;
};

export function Button({ title, onPress, variant = "lime", disabled }: Props) {
  if (variant === "outline") {
    return (
      <Pressable
        onPress={onPress}
        disabled={disabled}
        className="h-14 items-center justify-center rounded-full border-2 border-line"
      >
        <Text className="font-inter-bold text-base text-ink">{title}</Text>
      </Pressable>
    );
  }

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className="h-14 items-center justify-center rounded-full bg-lime"
    >
      <Text className="font-inter-bold text-base text-night">{title}</Text>
    </Pressable>
  );
}