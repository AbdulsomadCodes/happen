import { router } from "expo-router";
import { Text, View } from "react-native";
import { Download, X } from "lucide-react-native";
import { useState } from "react";
import { SubScreen } from "../../components/SubScreen";
import { Row, SectionLabel, Toggle, useInk } from "../../components/Row";
import { Radio } from "../../components/Radio";

type Who = "people" | "anyone" | "none";

const WHO: { key: Who; label: string }[] = [
  { key: "people", label: "People going to the same events" },
  { key: "anyone", label: "Anyone on HAPPEN" },
  { key: "none", label: "No one" },
];

export default function Privacy() {
  const ink = useInk();
  const [showGoing, setShowGoing] = useState(true);
  const [who, setWho] = useState<Who>("people");
  const [showAttended, setShowAttended] = useState(false);

  return (
    <SubScreen title="Privacy">
      <Row
        title="Show me in Who’s going"
        subtitle="Default for new events. Change it on any event."
        right={<Toggle value={showGoing} onChange={setShowGoing} />}
        last
      />

      <SectionLabel>Who can send me requests</SectionLabel>
      {WHO.map((w, i) => (
        <Row
          key={w.key}
          title={w.label}
          onPress={() => setWho(w.key)}
          right={<Radio active={who === w.key} />}
          last={i === WHO.length - 1}
        />
      ))}

      <View className="mt-4">
        <Row
          title="Show attended events"
          subtitle="Visible to connections only"
          right={<Toggle value={showAttended} onChange={setShowAttended} />}
          last
        />
      </View>

      <Row
        icon={<X size={22} color={ink} strokeWidth={2} />}
        title="Blocked people"
        subtitle="1 person"
        onPress={() => router.push("/settings/blocked")}
      />
      <Row
        icon={<Download size={22} color={ink} strokeWidth={2} />}
        title="Download my data"
        onPress={() => {}} /* TEMPORARY: export */
        last
      />

      <Text onPress={() => router.push("/settings/delete")} className="mt-8 font-inter-bold text-base text-danger underline">
        Delete account
      </Text>
    </SubScreen>
  );
}