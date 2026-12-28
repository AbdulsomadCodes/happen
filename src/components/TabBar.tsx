import { Pressable, Text, View } from "react-native";
import { router, type Href } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { House, Search, Ticket, User, Users, type LucideIcon } from "lucide-react-native";

// The only prop this component uses
type TabBarProps = {
  state: { index: number; routes: { key: string; name: string }[] };
};

const ICONS: Record<string, LucideIcon> = {
  home: House,
  discover: Search,
  tickets: Ticket,
  connect: Users,
  profile: User,
};

const LABELS: Record<string, string> = {
  home: "Home",
  discover: "Explore",
  tickets: "Tickets",
  connect: "Connect",
  profile: "Profile",
};

// TEMPORARY: unread count for the Connect tab. Replace with your messages API.
const BADGES: Record<string, number> = { connect: 2 };

export function TabBar({ state }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="absolute left-4 right-4 flex-row items-center justify-around rounded-full bg-night px-2 py-3"
      style={{ bottom: insets.bottom + 8 }}
    >
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const Icon = ICONS[route.name];
        const badge = BADGES[route.name];

        return (
          <Pressable
            key={route.key}
            onPress={() => router.navigate(`/${route.name}` as Href)}
            className={`h-14 items-center justify-center rounded-full px-4 ${
              focused ? "bg-lime" : ""
            }`}
          >
            <View>
              <Icon size={22} color={focused ? "#13111C" : "#C9C2E0"} strokeWidth={2} />
              {badge ? (
                <View className="absolute -right-2 -top-1 h-4 min-w-4 items-center justify-center rounded-full bg-[#F0525A] px-1">
                  <Text className="font-inter-bold text-[10px] text-white">{badge}</Text>
                </View>
              ) : null}
            </View>
            <Text
              className={`mt-1 font-inter-semibold text-[11px] ${
                focused ? "text-ink" : "text-[#C9C2E0]"
              }`}
            >
              {LABELS[route.name]}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}