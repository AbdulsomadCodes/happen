import { useEffect } from "react";
import { ActivityIndicator, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { currentOrder, getSelected, money } from "../../lib/payment";

// TEMPORARY: the outcome is chosen from the selected method until the backend is connected.
// Methods ending in 0000 fail, bank payments go to pending, everything else succeeds.
const PROCESS_MS = 2500;

export default function Processing() {
  const insets = useSafeAreaInsets();
  const { total } = currentOrder();

  useEffect(() => {
    const method = getSelected();
    const timer = setTimeout(() => {
      if (method.last4 === "0000") router.replace("/payment/failed");
      else if (method.kind === "bank") router.replace("/payment/pending");
      else router.replace("/tickets/done");
    }, PROCESS_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 12, paddingBottom: insets.bottom + 16 }}>
      <View className="flex-1 items-center justify-center px-8">
        <ActivityIndicator size="large" color="#6A12DA" />
        <Text className="mt-8 font-inter-bold text-3xl tracking-tight text-ink">Confirming your payment</Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          This can take up to a minute with some providers. Please don't close the app.
        </Text>
        <View className="mt-8 rounded-2xl bg-[#F3EEFD] p-4">
          <Text className="font-inter text-sm leading-5 text-brand">
            If your bank sends an approval request, approve it on your phone.
          </Text>
        </View>
      </View>
      <View className="mx-6 h-14 flex-row items-center justify-center gap-3 rounded-full bg-field">
        <ActivityIndicator size="small" color="#5E5A74" />
        <Text className="font-inter-semibold text-base text-muted">Paying {money(total)}…</Text>
      </View>
    </View>
  );
}