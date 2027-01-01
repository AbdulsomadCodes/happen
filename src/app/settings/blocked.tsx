import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { SubScreen } from "../../components/SubScreen";
import { Button } from "../../components/Button";

// TEMPORARY: mock blocked list. Replace with your blocks API.
const INITIAL = [{ id: "tunde", name: "Tunde B.", blockedOn: "6 Dec" }];

export default function Blocked() {
  const [blocked, setBlocked] = useState(INITIAL);

  return (
    <SubScreen title="Blocked people">
      <Text className="font-inter text-sm leading-5 text-muted">
        Blocked people can’t see your profile, find you in Who’s going or message you. They aren’t told.
      </Text>

      {blocked.length === 0 ? (
        <Text className="mt-16 text-center font-inter text-base text-muted">No one is blocked.</Text>
      ) : (
        <View className="mt-5">
          {blocked.map((b) => (
            <View key={b.id} className="flex-row items-center gap-4 border-b border-hairline py-4">
              <View className="h-12 w-12 rounded-full bg-card" />
              <View className="flex-1">
                <Text className="font-inter-bold text-base text-ink">{b.name}</Text>
                <Text className="mt-0.5 font-inter text-sm text-muted">Blocked {b.blockedOn}</Text>
              </View>
              <View className="w-28">
                <Button
                  title="Unblock"
                  variant="outline"
                  onPress={() => setBlocked((list) => list.filter((x) => x.id !== b.id))}
                />
              </View>
            </View>
          ))}
        </View>
      )}
    </SubScreen>
  );
}