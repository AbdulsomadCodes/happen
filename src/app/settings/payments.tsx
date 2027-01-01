import { router } from "expo-router";
import { Pressable, Text, View } from "react-native";
import { Landmark, Lock, MoreHorizontal, Plus, Zap } from "lucide-react-native";
import { SubScreen } from "../../components/SubScreen";
import { SectionLabel, useInk } from "../../components/Row";
import { PAYMENTS, PayMethod } from "../../lib/payments";

function Logo({ m }: { m: PayMethod }) {
  const ink = useInk();
  if (m.kind === "bank") {
    return (
      <View className="h-12 w-12 items-center justify-center rounded-2xl bg-tint">
        <Landmark size={20} color="#6A12DA" strokeWidth={2} />
      </View>
    );
  }
  if (m.brand === "visa") {
    return <Text className="w-12 font-inter-bold text-base" style={{ color: "#1A1F71" }}>VISA</Text>;
  }
  if (m.brand === "mastercard") {
    return (
      <View className="h-8 w-12 flex-row">
        <View className="h-8 w-8 rounded-full" style={{ backgroundColor: "#EB001B" }} />
        <View className="-ml-3 h-8 w-8 rounded-full" style={{ backgroundColor: "#F79E1B", opacity: 0.9 }} />
      </View>
    );
  }
  return (
    <View className="h-12 w-12 items-center justify-center rounded-2xl bg-card">
      <View className="h-6 w-6 rounded-full border-4" style={{ borderColor: "#00A86B" }} />
    </View>
  );
}

export default function Payments() {
  const ink = useInk();
  const cards = PAYMENTS.filter((p) => p.kind === "card");
  const banks = PAYMENTS.filter((p) => p.kind === "bank");
  const mobile = PAYMENTS.filter((p) => p.kind === "mobile");

  const Item = ({ m, last }: { m: PayMethod; last?: boolean }) => (
    <View className={`flex-row items-center gap-4 py-4 ${last ? "" : "border-b border-hairline"}`}>
      <Logo m={m} />
      <View className="flex-1">
        <View className="flex-row items-center gap-2">
          <Text className="font-inter-semibold text-base text-ink">{m.title}</Text>
          {m.isDefault ? (
            <View className="rounded-md bg-tint px-2 py-0.5">
              <Text className="font-inter-bold text-xs text-brand">Default</Text>
            </View>
          ) : null}
        </View>
        <Text className={`mt-0.5 font-inter text-sm ${m.expired ? "text-danger" : "text-muted"}`}>{m.sub}</Text>
      </View>
      <Pressable
        onPress={() => router.push({ pathname: "/settings/payment-actions/[id]", params: { id: m.id } })}
        className="h-10 w-10 items-center justify-center"
      >
        <MoreHorizontal size={22} color={ink} strokeWidth={2} />
      </Pressable>
    </View>
  );

  return (
    <SubScreen
      title="Payment methods"
      footer={
        <>
          <Pressable onPress={() => {}} /* TEMPORARY: add-method flow */ className="h-14 flex-row items-center justify-center gap-2 rounded-full border-2 border-line">
            <Plus size={18} color={ink} strokeWidth={2.5} />
            <Text className="font-inter-bold text-base text-ink">Add a payment method</Text>
          </Pressable>
          <View className="mt-3 flex-row items-start gap-2 px-2">
            <Lock size={14} color="#5E5A74" strokeWidth={2} />
            <Text className="flex-1 font-inter text-xs leading-4 text-muted">
              Details are kept by our licensed payment partner. HAPPEN only stores the last 4 digits. Bank transfer is always available at checkout.
            </Text>
          </View>
        </>
      }
    >
      <View className="flex-row items-start gap-3 rounded-2xl bg-tint p-4">
        <Zap size={18} color="#6A12DA" strokeWidth={2} />
        <Text className="flex-1 font-inter text-sm leading-5 text-brand">
          <Text className="font-inter-bold text-brand">One-tap checkout is on.</Text> Saved methods pay with Face ID, no details to retype.
        </Text>
      </View>

      <SectionLabel>Bank accounts</SectionLabel>
      {banks.map((m, i) => <Item key={m.id} m={m} last={i === banks.length - 1} />)}

      <SectionLabel>Cards</SectionLabel>
      {cards.map((m, i) => <Item key={m.id} m={m} last={i === cards.length - 1} />)}

      <SectionLabel>Mobile money</SectionLabel>
      {mobile.map((m, i) => <Item key={m.id} m={m} last={i === mobile.length - 1} />)}
    </SubScreen>
  );
}