import { ReactNode } from "react";
import { Pressable, Switch, Text, View } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { useIsDark } from "../lib/theme";

// Icon colour that follows the theme. Use it for icons inside screens.
export function useInk() {
  return useIsDark() ? "#F7F5FB" : "#13111C";
}

export function SectionLabel({ children }: { children: string }) {
  return (
    <Text className="mt-6 mb-1 font-inter-semibold text-xs uppercase tracking-widest text-muted">
      {children}
    </Text>
  );
}

export function Toggle({
  value,
  onChange,
  disabled,
}: {
  value: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <Switch
      value={value}
      onValueChange={onChange}
      disabled={disabled}
      trackColor={{ false: "#8E89A6", true: "#6A12DA" }}
      thumbColor="#FFFFFF"
    />
  );
}

type RowProps = {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  right?: ReactNode;
  onPress?: () => void;
  danger?: boolean;
  last?: boolean;
};

export function Row({ icon, title, subtitle, right, onPress, danger, last }: RowProps) {
  const ink = useInk();
  const cls = `flex-row items-center gap-4 py-4 ${last ? "" : "border-b border-hairline"}`;

  const content = (
    <>
      {icon}
      <View className="flex-1">
        <Text className={`font-inter-semibold text-base ${danger ? "text-danger" : "text-ink"}`}>
          {title}
        </Text>
        {subtitle ? <Text className="mt-0.5 font-inter text-sm text-muted">{subtitle}</Text> : null}
      </View>
      {right ?? (onPress ? <ChevronRight size={20} color={ink} strokeWidth={2} /> : null)}
    </>
  );

  return onPress ? (
    <Pressable onPress={onPress} className={cls}>
      {content}
    </Pressable>
  ) : (
    <View className={cls}>{content}</View>
  );
}