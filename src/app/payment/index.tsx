import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, ChevronLeft, CreditCard, Landmark, Lock, Plus, Smartphone } from "lucide-react-native";
import { StepBottomBar } from "../../components/TicketSteps";
import { goBack } from "../../lib/navigation";
import {
  currentOrder,
  getSelected,
  money,
  selectMethod,
  useMethods,
  useSelectedId,
  type MethodKind,
} from "../../lib/payment";

const ICONS: Record<MethodKind, typeof Landmark> = {
  bank: Landmark,
  card: CreditCard,
  wallet: Smartphone,
};

export default function PaymentIndex() {
  const insets = useSafeAreaInsets();
  const methods = useMethods();
  const selectedId = useSelectedId();
  const { event, ticket, qty, total } = currentOrder();
  const selected = getSelected();

  // Bank payments are approved in the bank app, so they skip the code screen
  const pay = () => router.push(selected.kind === "bank" ? "/payment/processing" : "/payment/verify");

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
            onPress={() => goBack("/tickets/review")}
            className="h-12 w-12 items-center justify-center rounded-full border-2 border-hairline bg-white"
          >
            <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
          </Pressable>
          <Text className="font-inter-bold text-base text-ink">Payment</Text>
          <Lock size={20} color="#5E5A74" strokeWidth={2} />
        </View>

        <View className="mt-6 flex-row items-center gap-4">
          <Image source={event.image} style={{ width: 56, height: 56, borderRadius: 14 }} contentFit="cover" />
          <View className="flex-1">
            <Text className="font-inter-bold text-base text-ink">{event.title}</Text>
            <Text className="mt-1 font-inter text-sm text-muted">
              {qty} × {ticket.name} · {event.time}
            </Text>
          </View>
          <Text className="font-inter-bold text-base text-ink">{money(total)}</Text>
        </View>

        <Text className="mt-8 font-inter-bold text-4xl tracking-tight text-ink">How will you pay?</Text>
        <Text className="mt-2 font-inter text-base text-muted">Your saved methods. Tap and pay.</Text>

        <View className="mt-6 gap-3">
          {methods.map((m) => {
            const on = m.id === selectedId;
            const Icon = ICONS[m.kind];
            return (
              <Pressable
                key={m.id}
                onPress={() => selectMethod(m.id)}
                className={`flex-row items-center gap-4 rounded-3xl border-2 p-4 ${
                  on ? "border-brand bg-[#F3EEFD]" : "border-line bg-white"
                }`}
              >
                <View className="h-12 w-12 items-center justify-center rounded-2xl bg-white">
                  <Icon size={20} color="#13111C" strokeWidth={2} />
                </View>
                <View className="flex-1">
                  <View className="flex-row items-center gap-2">
                    <Text className="font-inter-bold text-base text-ink">
                      {m.label} •••• {m.last4}
                    </Text>
                    {m.kind === "bank" ? (
                      <View className="rounded-full bg-lime px-2 py-0.5">
                        <Text className="font-inter-bold text-xs text-ink">One tap</Text>
                      </View>
                    ) : null}
                  </View>
                  <Text className="mt-1 font-inter text-sm text-muted">{m.sub}</Text>
                </View>
                <View
                  className={`h-6 w-6 items-center justify-center rounded-full border-2 ${
                    on ? "border-brand bg-brand" : "border-line"
                  }`}
                >
                  {on ? <Check size={14} color="#FFFFFF" strokeWidth={3} /> : null}
                </View>
              </Pressable>
            );
          })}
        </View>

        <Pressable onPress={() => router.push("/payment/add")} className="mt-6 flex-row items-center gap-2">
          <Plus size={18} color="#6A12DA" strokeWidth={2} />
          <Text className="font-inter-semibold text-base text-brand">Add a payment method</Text>
        </Pressable>

        <View className="mt-8 flex-row gap-3">
          <Lock size={16} color="#5E5A74" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-muted">
            Payments are processed by our licensed payment partner. HAPPEN never stores your full card or
            account details.
          </Text>
        </View>
      </ScrollView>

      <StepBottomBar
        bottom={insets.bottom}
        price={money(total)}
        sub={`${selected.label} •••• ${selected.last4}`}
        cta="Pay now"
        onPress={pay}
      />
    </View>
  );
}