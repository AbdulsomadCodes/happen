import { Pressable, Text, View } from "react-native";
import { ChevronDown, CreditCard } from "lucide-react-native";
import { useState } from "react";
import { SubScreen } from "../../components/SubScreen";
import { useInk } from "../../components/Row";

// Dropdown field. The option lists are TEMPORARY until the picker is built.
function Field({ label, value }: { label: string; value: string }) {
  const ink = useInk();
  return (
    <View className="mt-5">
      <Text className="mb-2 font-inter-semibold text-sm text-ink">{label}</Text>
      <Pressable
        onPress={() => {}}
        className="flex-row items-center justify-between rounded-2xl border-2 border-line bg-card px-4 py-3.5"
      >
        <Text className="font-inter text-base text-ink">{value}</Text>
        <ChevronDown size={20} color={ink} strokeWidth={2} />
      </Pressable>
    </View>
  );
}

export default function Region() {
  const [format, setFormat] = useState<"24" | "12">("24");

  return (
    <SubScreen title="Region">
      <Field label="City" value="Lagos, Nigeria" />
      <Field label="Currency" value="Nigerian naira (₦)" />

      <Text className="mt-5 mb-2 font-inter-semibold text-sm text-ink">Time format</Text>
      <View className="flex-row rounded-full bg-field p-1">
        {([
          { key: "24", label: "24-hour · 20:00" },
          { key: "12", label: "12-hour · 8:00 pm" },
        ] as const).map((o) => {
          const active = format === o.key;
          return (
            <Pressable
              key={o.key}
              onPress={() => setFormat(o.key)}
              className={`h-12 flex-1 items-center justify-center rounded-full ${active ? "bg-lime" : ""}`}
            >
              <Text className={`font-inter-semibold text-sm ${active ? "text-night" : "text-muted"}`}>
                {o.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <Field label="Language" value="English" />

      <View className="mt-6 flex-row items-start gap-3 rounded-2xl bg-tint p-4">
        <CreditCard size={18} color="#6A12DA" strokeWidth={2} />
        <Text className="flex-1 font-inter text-sm leading-5 text-brand">
          Payment options follow your country. Event times always show in the venue’s local time.
        </Text>
      </View>
    </SubScreen>
  );
}