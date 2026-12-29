import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Search } from "lucide-react-native";
import { categories } from "../../lib/categories";

export default function Discover() {
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      className="flex-1 bg-surface"
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{
        paddingTop: insets.top + 12,
        paddingHorizontal: 24,
        paddingBottom: insets.bottom + 120,
      }}
    >
      <Text className="font-inter-bold text-3xl tracking-tight text-ink">Categories</Text>
      <Text className="mt-2 font-inter text-base leading-6 text-muted">
        What’s on in Lagos this week, by the things you love.
      </Text>

      <Pressable
        onPress={() => router.push("/search")}
        className="mt-6 h-14 flex-row items-center gap-3 rounded-full bg-field px-5"
      >
        <Search size={20} color="#5E5A74" strokeWidth={2} />
        <Text className="font-inter text-base text-muted">Events, organisers, venues</Text>
      </Pressable>

      <View className="mt-6 flex-row flex-wrap justify-between gap-y-4">
        {categories.map((c) => (
          <Pressable
            key={c.name}
            onPress={() => router.push({ pathname: "/category/[name]", params: { name: c.name } })}
            className="h-[140px] w-[48%] overflow-hidden rounded-3xl"
          >
            <Image source={c.image} style={{ width: "100%", height: "100%" }} contentFit="cover" />
            <LinearGradient
              colors={["rgba(11,8,18,0)", "rgba(11,8,18,0.85)"]}
              style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 90 }}
            />
            <View className="absolute bottom-3 left-4">
              <Text className="font-inter-bold text-lg text-white">{c.name}</Text>
              <Text className="mt-0.5 font-inter text-xs text-white/80">{c.count} this week</Text>
            </View>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
}