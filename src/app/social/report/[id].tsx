import { useState } from "react";
import { Pressable, ScrollView, Switch, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft } from "lucide-react-native";
import { getPerson } from "../../../lib/people";
import { Button } from "../../../components/Button";
import { Radio } from "../../../components/Radio";

const REASONS = [
  "Harassment or unwanted messages",
  "Fake profile or scam",
  "Inappropriate photo",
  "Made me feel unsafe at an event",
  "Something else",
];

export default function ReportPerson() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = getPerson(id ?? "");
  const first = person?.name.split(" ")[0] ?? "them";

  const [reason, setReason] = useState(REASONS[0]);
  const [details, setDetails] = useState("");
  const [alsoBlock, setAlsoBlock] = useState(true);

  const send = () => {
    // TEMPORARY: send the report to your moderation API here
    router.replace("/connect");
  };

  return (
    <View
      className="flex-1 bg-surface"
      style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}
    >
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Report {first}</Text>
      </View>

      <ScrollView
        className="mt-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}
      >
        <Text className="font-inter-bold text-3xl tracking-tight text-ink">What’s wrong?</Text>
        <Text className="mt-2 font-inter text-sm leading-5 text-muted">
          {first} won’t know you reported them. Our team reviews every report within 24 hours.
        </Text>

        <View className="mt-5 gap-3">
          {REASONS.map((r) => {
            const active = reason === r;
            return (
              <Pressable
                key={r}
                onPress={() => setReason(r)}
                className={`flex-row items-center justify-between rounded-2xl border-2 bg-white px-5 py-4 ${
                  active ? "border-brand" : "border-line"
                }`}
              >
                <Text className="flex-1 pr-3 font-inter-bold text-base text-ink">{r}</Text>
                <Radio active={active} />
              </Pressable>
            );
          })}
        </View>

        <Text className="mt-6 font-inter-semibold text-sm text-ink">Add details (optional)</Text>
        <TextInput
          value={details}
          onChangeText={setDetails}
          placeholder="What happened, and when?"
          placeholderTextColor="#5E5A74"
          multiline
          className="mt-2 min-h-[56px] rounded-2xl border-2 border-line bg-white px-4 py-3 font-inter text-base text-ink"
        />

        <View className="mt-6 flex-row items-center justify-between">
          <View className="flex-1 pr-4">
            <Text className="font-inter-bold text-base text-ink">Also block {first}</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">
              They won’t see you or be able to contact you
            </Text>
          </View>
          <Switch
            value={alsoBlock}
            onValueChange={setAlsoBlock}
            trackColor={{ false: "#E3DFEE", true: "#6A12DA" }}
            thumbColor="#FFFFFF"
          />
        </View>
      </ScrollView>

      <View className="px-6">
        <Button title="Send report" onPress={send} />
      </View>
    </View>
  );
}