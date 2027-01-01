import { Pressable, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { ChevronRight, CreditCard, MessageSquare, Search, ShieldCheck, Ticket, User } from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { SubScreen } from "../../components/SubScreen";
import { SectionLabel, useInk } from "../../components/Row";

const TOPICS = [
  { key: "tickets", title: "Tickets and entry", sub: "QR codes, transfers, offline tickets", icon: Ticket },
  { key: "payments", title: "Payments and refunds", sub: "Failed payments, refunds, saved methods", icon: CreditCard },
  { key: "safety", title: "Safety and reporting", sub: "Blocking, reporting, staying safe at events", icon: ShieldCheck },
  { key: "account", title: "Account", sub: "Log-in, phone number, data", icon: User },
];

export default function Help() {
  const insets = useSafeAreaInsets();
  const ink = useInk();

  return (
    <SubScreen
      title="Help"
      footer={
        <>
          <Pressable
            onPress={() => {}} /* TEMPORARY: open support chat */
            className="h-14 flex-row items-center justify-center gap-2 rounded-full bg-lime"
          >
            <MessageSquare size={18} color="#0B0812" strokeWidth={2} />
            <Text className="font-inter-bold text-base text-night">Chat with support</Text>
          </Pressable>
          <Text className="mt-3 text-center font-inter text-xs text-muted">Usually replies in under 10 minutes, 8:00–22:00</Text>
        </>
      }
    >
      <View className="flex-row items-center gap-3 rounded-full bg-field px-5 py-4">
        <Search size={20} color="#5E5A74" strokeWidth={2} />
        <TextInput
          placeholder="Search help"
          placeholderTextColor="#5E5A74"
          className="flex-1 font-inter text-base text-ink"
        />
      </View>

      <Pressable
        onPress={() => {}} /* TEMPORARY: open the ticket thread */
        className="mt-4 flex-row items-center gap-4 rounded-3xl bg-card p-4"
      >
        <View className="h-12 w-12 items-center justify-center rounded-2xl bg-tint">
          <MessageSquare size={20} color="#6A12DA" strokeWidth={2} />
        </View>
        <View className="flex-1">
          <Text className="font-inter-bold text-base text-ink">Refund for Laugh Out Lagos</Text>
          <Text className="mt-0.5 font-inter text-sm text-muted">Open · we replied 2h ago</Text>
        </View>
        <ChevronRight size={20} color={ink} strokeWidth={2} />
      </Pressable>

      <SectionLabel>Topics</SectionLabel>
      {TOPICS.map((t, i) => {
        const Icon = t.icon;
        return (
          <Pressable
            key={t.key}
            onPress={() => {}} /* TEMPORARY: open topic articles */
            className={`flex-row items-center gap-4 py-4 ${i < TOPICS.length - 1 ? "border-b border-hairline" : ""}`}
          >
            <Icon size={22} color={ink} strokeWidth={2} />
            <View className="flex-1">
              <Text className="font-inter-semibold text-base text-ink">{t.title}</Text>
              <Text className="mt-0.5 font-inter text-sm text-muted">{t.sub}</Text>
            </View>
            <ChevronRight size={20} color={ink} strokeWidth={2} />
          </Pressable>
        );
      })}
    </SubScreen>
  );
}