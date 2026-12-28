import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { ChevronDown } from "lucide-react-native";

// Formats digits as 801 234 5678
function format(d: string) {
  return [d.slice(0, 3), d.slice(3, 6), d.slice(6, 10)].filter(Boolean).join(" ");
}

export function PhoneInput({
  value,
  onChangeText,
}: {
  value: string;
  onChangeText: (digits: string) => void;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={`h-16 flex-row items-center rounded-2xl border-2 bg-white px-4 ${
        focused ? "border-brand" : "border-hairline"
      }`}
    >
      <View className="flex-row items-center gap-2 border-r border-hairline pr-3">
        <Text className="font-inter-semibold text-lg text-ink">+234</Text>
        <ChevronDown size={18} color="#13111C" strokeWidth={2} />
      </View>
      <TextInput
        value={format(value)}
        onChangeText={(t) => onChangeText(t.replace(/\D/g, "").slice(0, 10))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        keyboardType="phone-pad"
        placeholder="Enter phone number"
        placeholderTextColor="#8E89A6"
        className="flex-1 pl-3 font-inter text-lg text-ink"
      />
    </View>
  );
}