import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, MessageSquare } from "lucide-react-native";
import { Button } from "../../../components/Button";

// TEMPORARY: the recipient's photo. Swap for the real recipient when you have one.
const recipientImg = require("../../../../assets/images/avatar-ada.png");

export default function TicketSent() {
  const insets = useSafeAreaInsets();
  const { id, name } = useLocalSearchParams<{ id: string; name: string }>();
  const who = name ?? "them";

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top, paddingBottom: insets.bottom + 16 }}>
      <View className="flex-1 items-center justify-center px-8">
        <View>
          <Image source={recipientImg} style={{ width: 120, height: 120, borderRadius: 60 }} contentFit="cover" />
          <View className="absolute bottom-0 right-0 h-8 w-8 items-center justify-center rounded-full border-2 border-surface bg-lime">
            <Check size={16} color="#13111C" strokeWidth={3} />
          </View>
        </View>

        <Text className="mt-8 text-center font-inter-bold text-3xl tracking-tight text-ink">
          Ticket sent to {who}
        </Text>
        <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">
          It’s in {who}’s wallet now with a fresh QR code. You still have ticket 1 of 2.
        </Text>
      </View>

      <View className="gap-4 px-6">
        <Button
          title="Back to my ticket"
          onPress={() => router.replace({ pathname: "/tickets/order/[id]", params: { id: id ?? "" } })}
        />
        <Pressable onPress={() => {}} className="flex-row items-center justify-center gap-2 py-2">
          <MessageSquare size={16} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-semibold text-base text-ink underline">Message {who}</Text>
        </Pressable>
      </View>
    </View>
  );
}