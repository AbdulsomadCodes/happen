import { Pressable, Text, View } from "react-native";
import { router, type Href } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { House, Search, Ticket, User, Users, type LucideIcon } from "lucide-react-native";

const TABS: { name: string; label: string; Icon: LucideIcon; href: string }[] = [
  { name: "home", label: "Home", Icon: House, href: "/home" },
  { name: "discover", label: "Explore", Icon: Search, href: "/discover" },
  { name: "tickets", label: "Tickets", Icon: Ticket, href: "/tickets" },
  { name: "connect", label: "Connect", Icon: Users, href: "/connect" },
  { name: "profile", label: "Profile", Icon: User, href: "/profile" },
];

// TEMPORARY: unread count for the Connect tab. Replace with your messages API.
const BADGES: Record<string, number> = { connect: 2 };

export function TabBar({ activeName }: { activeName: string }) {
  const insets = useSafeAreaInsets();

  return (
      <View
  className="absolute left-4 right-4 flex-row items-center justify-around bg-tabbar px-2 py-3"
  style={{
    bottom: insets.bottom + 8,
    borderRadius: 40,
    overflow: "hidden",
  }}
>
      {TABS.map(({ name, label, Icon, href }) => {
        const focused = name === activeName;
        const badge = BADGES[name];

        return (
          <Pressable
            key={name}
            onPress={() => router.navigate(href as Href)}
            className={`h-14 items-center justify-center rounded-full px-4 ${focused ? "bg-lime" : ""}`}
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
              className={`mt-1 font-inter-semibold text-[11px] ${focused ? "text-ink" : "text-[#C9C2E0]"}`}
            >
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}