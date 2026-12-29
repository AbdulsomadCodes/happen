import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Share } from "lucide-react-native";
import { EventCard } from "../../components/EventCard";
import { TabBar } from "../../components/TabBar";
import { events } from "../../lib/events";
import { goBack } from "../../lib/navigation";

const heroPhoto = require("../../../assets/images/hero-weekend.png");

export default function Collection() {
  const insets = useSafeAreaInsets();
  const list = events.slice(0, 3); // TEMPORARY: replace with this collection's events from your API

  return (
    <View className="flex-1 bg-surface">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 140 }}
      >
        <View className="h-[480px] overflow-hidden">
          <Image source={heroPhoto} style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }} contentFit="cover" />
          <LinearGradient
            colors={["rgba(11,8,18,0.55)", "rgba(11,8,18,0.6)", "rgba(11,8,18,0.96)"]}
            style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
          />

          <View className="absolute left-6 right-6" style={{ bottom: 28, top: insets.top + 110 }}>
            <Text className="font-inter-bold text-xs uppercase tracking-widest text-lime">
              Collection
            </Text>
            <Text className="mt-3 font-inter-bold text-5xl leading-[52px] tracking-tight text-white">
              December weekends worth leaving home for
            </Text>
            <Text className="mt-4 font-inter text-base leading-6 text-white/80">
              {list.length} events · 13–29 Dec · picked by the HAPPEN team
            </Text>
          </View>
        </View>

        <View className="gap-3 px-6 pt-6">
          {list.map((e) => (
            <EventCard key={e.id} event={e} onPress={() => {}} />
          ))}
        </View>
      </ScrollView>

      {/* Floating header over the photo */}
      <View
        className="absolute left-0 right-0 flex-row items-center justify-between px-6"
        style={{ top: insets.top + 12 }}
      >
        <Pressable
          onPress={() => goBack("/home")}
          className="h-12 w-12 items-center justify-center rounded-full bg-white/10"
        >
          <ChevronLeft size={24} color="#FFFFFF" strokeWidth={2} />
        </Pressable>
        <Pressable className="h-12 w-12 items-center justify-center rounded-full bg-white/10">
          <Share size={20} color="#FFFFFF" strokeWidth={2} />
        </Pressable>
      </View>

      <TabBar activeName="home" />
    </View>
  );
}