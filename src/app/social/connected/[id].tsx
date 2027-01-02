import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, MessageSquare } from "lucide-react-native";
import { Button } from "../../../components/Button";
import { getPerson } from "../../../lib/people";

const ME = require("../../../../assets/images/avatar-tunde-2.png");

// TEMPORARY: the event and day are fixed until the connection stores the event it was made at
export default function Connected() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const person = getPerson(id ?? "");
  const first = person?.name.split(" ")[0] ?? "them";

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      <View className="px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-card"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
      </View>

      <View className="flex-1 items-center justify-center px-8">
        <View className="flex-row">
          <Image source={ME} style={{ width: 140, height: 140, borderRadius: 70, borderWidth: 2, borderColor: "#FFFFFF" }} contentFit="cover" />
          {person ? (
            <Image
              source={person.photo}
              style={{ width: 140, height: 140, borderRadius: 70, marginLeft: -16, borderWidth: 3, borderColor: "#AEE81A" }}
              contentFit="cover"
            />
          ) : null}
        </View>

        <Text className="mt-10 text-center font-inter-bold text-3xl tracking-tight text-ink">
          You and {first} are connected
        </Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          You’re both going to Jazz & Blues Night on Friday.
        </Text>
      </View>

      <View className="gap-4 px-6">
        <Button
          title="Say hello"
          onPress={() => router.push({ pathname: "/social/chat/[id]", params: { id: id ?? "" } })}
        />
        <Pressable
          onPress={() => router.push({ pathname: "/social/who-going/[id]", params: { id: "jazz" } })}
          className="flex-row items-center justify-center gap-2 py-2"
        >
          <MessageSquare size={16} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-bold text-base text-ink underline">Back to who’s going</Text>
        </Pressable>
      </View>
    </View>
  );
}