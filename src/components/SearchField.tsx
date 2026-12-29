import { useState } from "react";
import { Pressable, TextInput, View } from "react-native";
import { Search, X } from "lucide-react-native";

export function SearchField({
  value,
  onChangeText,
  onSubmit,
  autoFocus = false,
  placeholder = "Events, organisers, venues",
}: {
  value: string;
  onChangeText: (t: string) => void;
  onSubmit?: () => void;
  autoFocus?: boolean;
  placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View
      className={`h-14 flex-1 flex-row items-center gap-3 rounded-full bg-field px-5 ${
        focused ? "border-2 border-brand" : "border-2 border-transparent"
      }`}
    >
      <Search size={20} color="#5E5A74" strokeWidth={2} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        onSubmitEditing={onSubmit}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoFocus={autoFocus}
        autoCapitalize="none"
        returnKeyType="search"
        placeholder={placeholder}
        placeholderTextColor="#8E89A6"
        className="flex-1 font-inter text-base text-ink"
      />
      {value ? (
        <Pressable
          onPress={() => onChangeText("")}
          hitSlop={8}
          className="h-8 w-8 items-center justify-center rounded-full bg-white"
        >
          <X size={16} color="#13111C" strokeWidth={2} />
        </Pressable>
      ) : null}
    </View>
  );
}