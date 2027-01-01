import { router } from "expo-router";
import { Pressable, Text } from "react-native";
import { CreditCard, Flag, Globe, MessageSquare, Bell, ShieldCheck, User } from "lucide-react-native";
import { SubScreen } from "../../components/SubScreen";
import { Row, SectionLabel, useInk } from "../../components/Row";

export default function Settings() {
  const ink = useInk();
  const icon = (Icon: any) => <Icon size={22} color={ink} strokeWidth={2} />;

  return (
    <SubScreen title="Settings">
      <SectionLabel>Account</SectionLabel>
      <Row icon={icon(User)} title="Account" subtitle="Phone, email, log-in and sessions" onPress={() => router.push("/settings/account")} />
      <Row icon={icon(ShieldCheck)} title="Privacy & visibility" subtitle="Who can see and contact you" onPress={() => router.push("/settings/privacy")} last />

      <SectionLabel>Preferences</SectionLabel>
      <Row icon={icon(Bell)} title="Alerts" subtitle="Reminders, tickets, requests" onPress={() => router.push("/settings/alerts")} />
      <Row icon={icon(CreditCard)} title="Payment methods" subtitle="Visa ending 4417" onPress={() => router.push("/settings/payments")} />
      <Row icon={icon(Globe)} title="Region" subtitle="Lagos · ₦ · 24-hour · English" onPress={() => router.push("/settings/region")} last />

      <SectionLabel>Help & safety</SectionLabel>
      <Row icon={icon(MessageSquare)} title="Help & support" subtitle="Ticket issues and disputes" onPress={() => router.push("/settings/help")} />
      <Row icon={icon(Flag)} title="Refunds, terms & privacy policy" onPress={() => {}} /* TEMPORARY: link to policy page */ last />

      <Pressable onPress={() => router.push("/settings/logout")} className="mt-8 items-center py-3">
        <Text className="font-inter-bold text-base text-ink underline">Log out</Text>
      </Pressable>
    </SubScreen>
  );
}