import { router } from "expo-router";
import { Clock } from "lucide-react-native";
import { useState } from "react";
import { SubScreen } from "../../components/SubScreen";
import { Row, SectionLabel, Toggle, useInk } from "../../components/Row";

export default function Alerts() {
  const ink = useInk();
  const [on, setOn] = useState<Record<string, boolean>>({
    reminders: true,
    saved: true,
    weekly: true,
    requests: true,
    messages: true,
    community: false,
  });
  const set = (k: string) => (v: boolean) => setOn((s) => ({ ...s, [k]: v }));

  return (
    <SubScreen title="Alerts">
      <SectionLabel>Tickets</SectionLabel>
      <Row title="Ticket and order updates" subtitle="Changes, cancellations and refunds. Always on." right={<Toggle value disabled />} />
      <Row title="Event reminders" subtitle="The day before and 3 hours before" right={<Toggle value={on.reminders} onChange={set("reminders")} />} last />

      <SectionLabel>Discovery</SectionLabel>
      <Row title="Saved events on sale" subtitle="When tickets for events you saved go on sale" right={<Toggle value={on.saved} onChange={set("saved")} />} />
      <Row title="Weekly picks" subtitle="Friday morning, things on this weekend" right={<Toggle value={on.weekly} onChange={set("weekly")} />} last />

      <SectionLabel>People</SectionLabel>
      <Row title="Connection requests" right={<Toggle value={on.requests} onChange={set("requests")} />} />
      <Row title="Messages" right={<Toggle value={on.messages} onChange={set("messages")} />} />
      <Row title="Event community" subtitle="Posts in communities you’re in" right={<Toggle value={on.community} onChange={set("community")} />} last />

      <SectionLabel>Quiet hours</SectionLabel>
      <Row
        icon={<Clock size={22} color={ink} strokeWidth={2} />}
        title="22:00 – 08:00"
        subtitle="Only ticket updates come through"
        onPress={() => {}} /* TEMPORARY: time picker */
        last
      />
    </SubScreen>
  );
}