import { useState, type ReactNode } from "react";
import { Image, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AuthHeader } from "./AuthHeader";
import { Button } from "./Button";
import { PhoneInput } from "./PhoneInput";

const googleLogo = require("../../assets/images/google.png");
const appleLogo = require("../../assets/images/apple.png");

type Props = {
  title: string;
  subtitle: string;
  footer: ReactNode;
  onNext: (phone: string) => void;
};

export function PhoneAuthScreen({ title, subtitle, footer, onNext }: Props) {
  const insets = useSafeAreaInsets();
  const [phone, setPhone] = useState("");

  return (
    <View className="flex-1 bg-surface">
      <AuthHeader />

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 24, paddingBottom: 24 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text className="font-inter-bold text-4xl leading-[44px] tracking-tight text-ink">
          {title}
        </Text>
        <Text className="mt-3 font-inter text-base leading-6 text-muted">{subtitle}</Text>

        <Text className="mb-2 mt-8 font-inter-semibold text-sm text-ink">Phone number</Text>
        <PhoneInput value={phone} onChangeText={setPhone} />

        <View className="my-7 flex-row items-center gap-3">
          <View className="h-px flex-1 bg-hairline" />
          <Text className="font-inter text-sm text-muted">or</Text>
          <View className="h-px flex-1 bg-hairline" />
        </View>

        <View className="gap-3">
          <Button
            variant="outline"
            title="Continue with Google"
            onPress={() => {}}
            icon={<Image source={googleLogo} style={{ width: 20, height: 20 }} />}
          />
          <Button
            variant="outline"
            title="Continue with Apple"
            onPress={() => {}}
            icon={<Image source={appleLogo} style={{ width: 20, height: 20 }} />}
          />
        </View>

        {footer}
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button title="Send code" disabled={phone.length !== 10} onPress={() => onNext(phone)} />
      </View>
    </View>
  );
}