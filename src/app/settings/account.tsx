import { router } from "expo-router";
import { Text, View } from "react-native";
import { ChevronRight, Download, Lock, MessageSquare, Smartphone, User, ShieldCheck } from "lucide-react-native";
import { SubScreen } from "../../components/SubScreen";
import { Row, SectionLabel, Toggle, useInk } from "../../components/Row";
import { useState } from "react";

export default function Account() {
  const ink = useInk();
  const [faceId, setFaceId] = useState(true);
  const icon = (Icon: any) => <Icon size={22} color={ink} strokeWidth={2} />;
  const verified = (
    <View className="rounded-full bg-lime/30 px-2.5 py-1">
      <Text className="font-inter-semibold text-xs text-[#3D5A00]">Verified</Text>
    </View>
  );

  return (
    <SubScreen title="Account">
      <SectionLabel>Signed in as</SectionLabel>
      <Row icon={icon(User)} title="Toheeb Wahab" subtitle="Edit on your profile" onPress={() => router.push("/account/edit")} />
      <Row icon={icon(Smartphone)} title="+234 801 •••  5678" subtitle="Used to log in" right={verified} />
      <Row icon={icon(MessageSquare)} title="toheebwahab@gmail.com" subtitle="Receipts and ticket copies" onPress={() => {}} /* TEMPORARY: change email */ last />

      <SectionLabel>Security</SectionLabel>
      <Row icon={icon(ShieldCheck)} title="Face ID for payments" subtitle="On · needed for one-tap checkout" right={<Toggle value={faceId} onChange={setFaceId} />} />
      <Row icon={icon(Lock)} title="Devices" subtitle="iPhone 15 · this phone, and 1 other" onPress={() => {}} /* TEMPORARY: devices list */ last />

      <SectionLabel>Your data</SectionLabel>
      <Row icon={icon(Download)} title="Download my data" subtitle="A copy of your account, tickets and messages" onPress={() => {}} /* TEMPORARY: export */ last />

      <Text
        onPress={() => router.push("/settings/delete")}
        className="mt-8 font-inter-bold text-base text-danger underline"
      >
        Delete account
      </Text>
    </SubScreen>
  );
}