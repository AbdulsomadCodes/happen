import { useRef, useState, type ComponentRef } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { AlertCircle, ChevronLeft, Lock, ShieldCheck } from "lucide-react-native";
import { Button } from "../../components/Button";
import { getSelected, money, currentOrder } from "../../lib/payment";
import { goBack } from "../../lib/navigation";

const CODE_LENGTH = 6;
// TEMPORARY: the code the bank "sends" until the backend is connected. Testing code: 123456
const MOCK_CODE = "123456";

export default function Verify() {
  const insets = useSafeAreaInsets();
  const method = getSelected();
  const { total } = currentOrder();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const activeIndex = Math.min(code.length, CODE_LENGTH - 1);

  const confirm = () => {
    if (code !== MOCK_CODE) {
      setError("That code isn't right. Check the message from your bank and try again.");
      return;
    }
    router.push("/payment/processing");
  };

  return (
    <View className="flex-1 bg-surface">
      <View className="px-6" style={{ paddingTop: insets.top + 12 }}>
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => goBack("/payment")}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
          >
            <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Text className="font-inter-bold text-base text-ink">Verify payment</Text>
          <Lock size={20} color="#5E5A74" strokeWidth={2} />
        </View>
      </View>

      <View className="flex-1 px-6 pt-8">
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-brand/10">
          <ShieldCheck size={22} color="#6A12DA" strokeWidth={2} />
        </View>
        <Text className="mt-6 font-inter-bold text-3xl tracking-tight text-ink">Enter the code from your bank</Text>
        <Text className="mt-3 font-inter text-base leading-6 text-muted">
          Your {method.label} sent a one-time code to approve {money(total)} for HAPPEN.
        </Text>

        <Pressable onPress={() => inputRef.current?.focus()} className="mt-8 flex-row gap-2">
          {Array.from({ length: CODE_LENGTH }).map((_, i) => (
            <View
              key={i}
              className={`h-16 flex-1 items-center justify-center rounded-xl border-2 bg-white ${
                error ? "border-danger" : i === activeIndex ? "border-brand" : "border-line"
              }`}
            >
              <Text className="font-inter-semibold text-2xl text-ink">{code[i] ?? ""}</Text>
            </View>
          ))}
        </Pressable>

        <TextInput
          ref={inputRef}
          value={code}
          onChangeText={(t) => {
            setError("");
            setCode(t.replace(/\D/g, "").slice(0, CODE_LENGTH));
          }}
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

        <View className="mt-6 rounded-2xl bg-field p-4">
          <Text className="font-inter text-sm leading-5 text-muted">
            This check comes from your bank. HAPPEN will never call you or ask for this code.
          </Text>
        </View>
      </View>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button title="Confirm payment" disabled={code.length !== CODE_LENGTH} onPress={confirm} />
      </View>
    </View>
  );
}