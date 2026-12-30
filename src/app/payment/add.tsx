import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Lock } from "lucide-react-native";
import { Button } from "../../components/Button";
import { Chip } from "../../components/Chip";
import { goBack } from "../../lib/navigation";
import { addMethod, type Method, type MethodKind } from "../../lib/payment";

const KINDS: { key: MethodKind; label: string }[] = [
  { key: "bank", label: "Bank account" },
  { key: "card", label: "Debit or credit card" },
  { key: "wallet", label: "Mobile money" },
];
const BANKS = ["GTBank", "Zenith Bank", "FCMB", "Access Bank", "First Bank"];
const WALLETS = ["OPay", "PalmPay", "MoMo PSB", "Moniepoint"];
const INPUT = "mt-2 h-14 rounded-2xl border-2 border-hairline bg-white px-4 font-inter text-base text-ink";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <View className="mt-6">
      <Text className="font-inter-semibold text-sm text-ink">{label}</Text>
      {children}
    </View>
  );
}

export default function AddMethod() {
  const insets = useSafeAreaInsets();
  const [kind, setKind] = useState<MethodKind>("card");

  // Card fields
  const [number, setNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [name, setName] = useState("");

  // Bank fields
  const [bank, setBank] = useState(BANKS[0]);
  const [account, setAccount] = useState("");

  // Mobile money fields
  const [wallet, setWallet] = useState(WALLETS[0]);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");

  const digits = number.replace(/\D/g, "");
  const valid =
    kind === "card"
      ? digits.length === 16 && expiry.length >= 4 && cvv.length === 3 && name.trim().length > 0
      : kind === "bank"
      ? account.length === 10
      : phone.length === 11 && code.length === 6;

  const save = () => {
    const m: Method =
      kind === "card"
        ? { id: `card-${digits}`, kind, label: "Card", last4: digits.slice(-4), sub: "Card · your bank may ask for a code" }
        : kind === "bank"
        ? { id: `bank-${account}`, kind, label: bank, last4: account.slice(-4), sub: "Pay by bank · approved once, no codes" }
        : { id: `wallet-${phone}`, kind, label: wallet, last4: phone.slice(-4), sub: "Mobile money · one tap" };
    addMethod(m);
    router.replace("/payment");
  };

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingTop: insets.top + 12,
          paddingHorizontal: 24,
          paddingBottom: insets.bottom + 140,
        }}
      >
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={() => goBack("/payment")}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
          >
            <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Text className="font-inter-bold text-base text-ink">Add a payment method</Text>
          <Lock size={20} color="#5E5A74" strokeWidth={2} />
        </View>

        <Text className="mt-8 font-inter-bold text-3xl tracking-tight text-ink">Choose a method</Text>
        <View className="mt-4 flex-row flex-wrap gap-2">
          {KINDS.map((k) => (
            <Chip key={k.key} label={k.label} active={kind === k.key} onPress={() => setKind(k.key)} />
          ))}
        </View>

        {kind === "card" ? (
          <>
            <Field label="Card number">
              <TextInput
                value={number}
                onChangeText={(t) => setNumber(t.replace(/[^\d ]/g, "").slice(0, 19))}
                keyboardType="number-pad"
                placeholder="4187 5420 9931 4417"
                placeholderTextColor="#8E89A6"
                className={INPUT}
              />
            </Field>
            <View className="flex-row gap-3">
              <View className="flex-1">
                <Field label="Expiry">
                  <TextInput
                    value={expiry}
                    onChangeText={(t) => setExpiry(t.replace(/\D/g, "").slice(0, 4))}
                    keyboardType="number-pad"
                    placeholder="MMYY"
                    placeholderTextColor="#8E89A6"
                    className={INPUT}
                  />
                </Field>
              </View>
              <View className="flex-1">
                <Field label="CVV">
                  <TextInput
                    value={cvv}
                    onChangeText={(t) => setCvv(t.replace(/\D/g, "").slice(0, 3))}
                    keyboardType="number-pad"
                    secureTextEntry
                    placeholder="•••"
                    placeholderTextColor="#8E89A6"
                    className={INPUT}
                  />
                </Field>
              </View>
            </View>
            <Field label="Name on card">
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Name as on card"
                placeholderTextColor="#8E89A6"
                className={INPUT}
              />
            </Field>
          </>
        ) : null}

        {kind === "bank" ? (
          <>
            <Field label="Bank">
              <View className="mt-2 flex-row flex-wrap gap-2">
                {BANKS.map((b) => (
                  <Chip key={b} label={b} active={bank === b} onPress={() => setBank(b)} />
                ))}
              </View>
            </Field>
            <Field label="Account number">
              <TextInput
                value={account}
                onChangeText={(t) => setAccount(t.replace(/\D/g, "").slice(0, 10))}
                keyboardType="number-pad"
                placeholder="10-digit account number"
                placeholderTextColor="#8E89A6"
                className={INPUT}
              />
            </Field>
          </>
        ) : null}

        {kind === "wallet" ? (
          <>
            <Field label="Provider">
              <View className="mt-2 flex-row flex-wrap gap-2">
                {WALLETS.map((w) => (
                  <Chip key={w} label={w} active={wallet === w} onPress={() => setWallet(w)} />
                ))}
              </View>
            </Field>
            <Field label="Wallet phone number">
              <TextInput
                value={phone}
                onChangeText={(t) => setPhone(t.replace(/\D/g, "").slice(0, 11))}
                keyboardType="phone-pad"
                placeholder="08012345678"
                placeholderTextColor="#8E89A6"
                className={INPUT}
              />
            </Field>
            <Field label={`Code sent by ${wallet}`}>
              <TextInput
                value={code}
                onChangeText={(t) => setCode(t.replace(/\D/g, "").slice(0, 6))}
                keyboardType="number-pad"
                placeholder="6-digit code"
                placeholderTextColor="#8E89A6"
                className={INPUT}
              />
            </Field>
          </>
        ) : null}
      </ScrollView>

      <View className="px-6" style={{ paddingBottom: insets.bottom + 16 }}>
        <Button title="Save method" disabled={!valid} onPress={save} />
      </View>
    </View>
  );
}