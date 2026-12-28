import { Pressable, ScrollView, Text, View } from "react-native";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { CategoryTile } from "../../components/CategoryTile";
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
      <Text className="font-inter-bold text-3xl tracking-tight text-ink">Explore</Text>
      <Text className="mt-2 font-inter text-base leading-6 text-muted">
        What’s on in Lagos this week, by the things you love.
      </Text>

      <View className="mt-6 flex-row flex-wrap justify-between gap-y-4">
        {categories.map((c) => (
          <CategoryTile
            key={c.name}
            name={c.name}
            count={c.count}
            image={c.image}
            onPress={() => router.push({ pathname: "/category/[name]", params: { name: c.name } })}
          />
        ))}
      </View>
    </ScrollView>
  );
}