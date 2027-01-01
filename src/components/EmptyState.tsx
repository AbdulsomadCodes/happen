import { ReactNode } from "react";
import { Text, View } from "react-native";
import { Button } from "./Button";

type Action = { title: string; onPress: () => void };

type Props = {
  icon: (ink: string) => ReactNode;
  title: string;
  body: string;
  primary?: Action;
  secondary?: Action;
};

// Icon colour is passed in so it follows the theme.
export function EmptyState({ icon, title, body, primary, secondary }: Props) {
  return (
    <View className="items-center px-8 py-16">
      <View className="h-20 w-20 items-center justify-center rounded-3xl bg-field">
        {icon("#13111C")}
      </View>
      <Text className="mt-6 text-center font-inter-bold text-2xl text-ink">{title}</Text>
      <Text className="mt-3 text-center font-inter text-base leading-6 text-muted">{body}</Text>

      {primary ? (
        <View className="mt-8 w-full">
          <Button title={primary.title} onPress={primary.onPress} />
        </View>
      ) : null}
      {secondary ? (
        <View className="mt-3 w-full">
          <Button title={secondary.title} variant="outline" onPress={secondary.onPress} />
        </View>
      ) : null}
    </View>
  );
}