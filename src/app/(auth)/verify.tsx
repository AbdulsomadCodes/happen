import { useEffect, useRef, useState, type ComponentRef } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertCircle, Clock } from "lucide-react-native";
import { AuthHeader } from "../../components/AuthHeader";
import { Button } from "../../components/Button";
import { goBack } from "../../lib/navigation";
import { onboarding, sendCode, verifyCode } from "../../lib/session";

const CODE_LENGTH = 6;
const RESEND_SECONDS = 42;

export default function Verify() {
  const insets = useSafeAreaInsets();
  const { phone = "" } = useLocalSearchParams<{ phone?: string }>();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);

  const number = phone || onboarding.phone;
  const masked =
    number.length >= 10 ? `+234 ${number.slice(0, 3)} ••• ${number.slice(-4)}` : "+234";

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [seconds]);

  const onChange = (text: string) => {
    setError("");
    setCode(text.replace(/\D/g, "").slice(0, CODE_LENGTH));
  };

  const onVerify = () => {
    if (!verifyCode(code)) {
      setError("That code didn’t work. Check it or request a new one.");
      return;
    }
    router.push("/(auth)/location");
  };

  const onResend = () => {
    sendCode(number);
    setCode("");
    setError("");
    setSeconds(RESEND_SECONDS);
  };

  const activeIndex = Math.min(code.length, CODE_LENGTH - 1);

  return (
    <View className="flex-1 bg-surface" style={{ paddingBottom: insets.bottom + 16 }}>
      <AuthHeader />

      <View className="flex-1 px-6 pt-6">
        <Text className="font-inter-bold text-3xl tracking-tight text-ink">
          Enter the 6-digit code
        </Text>
        <View className="mt-3 flex-row flex-wrap items-center">
          <Text className="font-inter text-base text-muted">Sent to {masked}. </Text>
          <Pressable onPress={() => goBack("/(auth)/sign-in")} hitSlop={8}>
            <Text className="font-inter-semibold text-base text-brand">Change</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => inputRef.current?.focus()} className="mt-8 flex-row gap-2">
          {Array.from({ length: CODE_LENGTH }).map((_, i) => (
            <View
              key={i}
              className={`h-16 flex-1 items-center justify-center rounded-xl border-2 bg-white ${
                error ? "border-danger" : i === activeIndex ? "border-ink" : "border-line"
              }`}
            >
              <Text className="font-inter-semibold text-2xl text-ink">{code[i] ?? ""}</Text>
            </View>
          ))}
        </Pressable>

        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={onChange}
          keyboardType="number-pad"
          maxLength={CODE_LENGTH}
          autoFocus
          style={{ position: "absolute", opacity: 0, height: 0, width: 0 }}
        />

        {error ? (
          <View className="mt-3 flex-row items-center gap-2">
            <AlertCircle size={16} color="#C62828" strokeWidth={2} />
            <Text className="flex-1 font-inter text-sm text-danger">{error}</Text>
          </View>
        ) : null}

        <View className="mt-6 flex-row items-center gap-2">
          <Clock size={16} color="#5E5A74" strokeWidth={2} />
          {seconds > 0 ? (
            <Text className="font-inter text-sm text-muted">
              Resend code in{" "}
              <Text className="font-inter-semibold text-ink">
                0:{String(seconds).padStart(2, "0")}
              </Text>
            </Text>
          ) : (
            <Pressable onPress={onResend} hitSlop={8}>
              <Text className="font-inter-semibold text-sm text-brand">Resend code</Text>
            </Pressable>
          )}
        </View>
      </View>

      <View className="px-6">
        <Button title="Verify" disabled={code.length !== CODE_LENGTH} onPress={onVerify} />
      </View>
    </View>
  );
}