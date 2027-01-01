import { ActivityIndicator, Pressable, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type Props = {
  total: string;
  tickets: number;
  checking: boolean;
  onContinue: () => void;
};

export function CheckoutBar({ total, tickets, checking, onContinue }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute bottom-0 left-0 right-0 flex-row items-center justify-between bg-night px-6 pt-4"
      style={{ paddingBottom: insets.bottom + 16, borderTopLeftRadius: 32, borderTopRightRadius: 32 }}
    >
      <View>
        <Text className="font-inter-bold text-xl text-white">{total}</Text>
        <Text className="font-inter text-xs text-[#CFC6E6]">
          {tickets} {tickets === 1 ? "ticket" : "tickets"} · fees included
        </Text>
      </View>
      <Pressable
        onPress={onContinue}
        disabled={checking}
        className={`h-14 flex-row items-center justify-center gap-2 rounded-full px-6 ${
          checking ? "bg-field" : "bg-lime"
        }`}
      >
        {checking ? <ActivityIndicator size="small" color="#5E5A74" /> : null}
        <Text className={`font-inter-bold text-base ${checking ? "text-muted" : "text-night"}`}>
          {checking ? "Checking..." : "Continue"}
        </Text>
      </Pressable>
    </View>
  );
}