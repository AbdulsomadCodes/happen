import type { ReactNode } from "react";
import { Pressable, Text } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "lime" | "outline";
  disabled?: boolean;
  icon?: ReactNode;
};

export function Button({ title, onPress, variant = "lime", disabled = false, icon }: Props) {
  const box = disabled
    ? "bg-field"
    : variant === "lime"
    ? "bg-lime"
    : "border-2 border-line bg-transparent";

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      className={`h-14 flex-row items-center justify-center gap-3 rounded-full ${box} active:opacity-80`}
    >
      {icon}
      <Text className={`font-inter-semibold text-base ${disabled ? "text-muted" : "text-ink"}`}>
        {title}
      </Text>
    </Pressable>
  );
}