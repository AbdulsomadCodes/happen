import { Pressable, Text } from "react-native";
import { Image, type ImageSource } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

export function CategoryTile({
  name,
  count,
  image,
  onPress,
}: {
  name: string;
  count: number;
  image: ImageSource;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} className="h-[140px] w-[48%] overflow-hidden rounded-3xl">
      <Image source={image} style={{ width: "100%", height: "100%" }} contentFit="cover" />
      <LinearGradient
        colors={["rgba(11,8,18,0)", "rgba(11,8,18,0.85)"]}
        style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 90 }}
      />
      <Text className="absolute bottom-3 left-4 font-inter-bold text-lg text-white">{name}</Text>
      <Text className="absolute bottom-3 left-4 mt-7 font-inter text-xs text-white/80">
        {count} this week
      </Text>
    </Pressable>
  );
}