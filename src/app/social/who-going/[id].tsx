import { Pressable, ScrollView, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronLeft, Clock, Eye, Users } from "lucide-react-native";
import { EVENT_INFO, PEOPLE } from "../../../lib/people";
import { SubScreen } from "../../../components/SubScreen";
import { EmptyState } from "../../../components/EmptyState";
import { Button } from "../../../components/Button";



export default function WhoIsGoing() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const event = EVENT_INFO[(id as keyof typeof EVENT_INFO) ?? "afro"] ?? EVENT_INFO.afro;

  // TEMPORARY: the visible list is the same for every event until attendance is stored
  const connections = PEOPLE.filter((p) => p.connected);
  const others = PEOPLE.filter((p) => !p.connected && !p.pending);
  const pending = PEOPLE.filter((p) => p.pending);

  const Row = ({ p }: { p: (typeof PEOPLE)[number] }) => (
    <View className="flex-row items-center gap-4 py-4">
      <View
        className="rounded-full"
        style={{ borderWidth: p.connected ? 2 : 0, borderColor: "#AEE81A", padding: 2 }}
      >
        <Image source={p.photo} style={{ width: 52, height: 52, borderRadius: 26 }} contentFit="cover" />
      </View>
      <Pressable
        className="flex-1"
        onPress={() => router.push({ pathname: "/social/person/[id]", params: { id: p.id } })}
      >
        <Text className="font-inter-bold text-base text-ink">{p.name}</Text>
        <Text className="mt-0.5 font-inter text-sm text-muted">{p.status}</Text>
      </Pressable>
      {p.connected ? (
        <Pressable
          onPress={() => router.push({ pathname: "/social/chat/[id]", params: { id: p.id } })}
          className="rounded-full border-2 border-line px-5 py-2.5"
        >
          <Text className="font-inter-bold text-sm text-ink">Message</Text>
        </Pressable>
      ) : p.pending ? (
        <View className="flex-row items-center gap-1.5 rounded-full bg-field px-4 py-2.5">
          <Clock size={14} color="#5E5A74" strokeWidth={2} />
          <Text className="font-inter-bold text-sm text-muted">Pending</Text>
        </View>
      ) : (
        <Pressable
          onPress={() => router.push({ pathname: "/social/person/[id]", params: { id: p.id } })}
          className="rounded-full bg-brand px-5 py-2.5"
        >
          <Text className="font-inter-bold text-sm text-white">Connect</Text>
        </Pressable>
      )}
    </View>
  );

    // TEMPORARY: set to true to preview the empty state
  const FORCE_EMPTY = false;
  const visibleCount = connections.length + others.length + pending.length;

  if (visibleCount === 0 || FORCE_EMPTY) {
    return (
      <SubScreen
        title="Who’s going"
        footer={
          <>
            <Button
              title="Show me on this event"
              onPress={() => router.push({ pathname: "/social/visibility/[id]", params: { id: id ?? "afro" } })}
            />
            <View className="mt-3">
              <Button
                title="Invite friends"
                variant="outline"
                onPress={() => router.push({ pathname: "/share/[id]", params: { id: id ?? "afro" } })}
              />
            </View>
          </>
        }
      >
        <EmptyState
          icon={() => <Users size={28} color="#13111C" strokeWidth={2} />}
          title="No one’s visible yet"
          body="Showing who’s going is everyone’s own choice. Be the first, or bring a friend."
        />
      </SubScreen>
    );
  }

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8 }}>
      <View className="flex-row items-center justify-center px-6">
        <Pressable
          onPress={() => router.back()}
          className="absolute left-6 h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Who’s going</Text>
      </View>

      <ScrollView
        className="mt-5"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 24 }}
      >
        <View className="flex-row items-center gap-4">
          <Image source={event.image} style={{ width: 72, height: 72, borderRadius: 16 }} contentFit="cover" />
          <View className="flex-1">
            <Text className="font-inter-bold text-lg text-ink">{event.title}</Text>
            <Text className="mt-0.5 font-inter text-sm text-muted">
              {event.members} people visible · {connections.length} connections
            </Text>
          </View>
        </View>

        <View className="mt-5 flex-row items-start gap-3 rounded-2xl bg-[#F3EEFD] p-4">
          <Users size={20} color="#6A12DA" strokeWidth={2} />
          <Text className="flex-1 font-inter text-sm leading-5 text-brand">
            Only people who chose to be visible appear here.
          </Text>
        </View>

        {connections.length > 0 ? (
          <>
            <Text className="mt-6 font-inter-semibold text-xs uppercase tracking-widest text-muted">Your connections</Text>
            {connections.map((p) => <Row key={p.id} p={p} />)}
          </>
        ) : null}

        {others.length > 0 ? (
          <>
            <Text className="mt-6 font-inter-semibold text-xs uppercase tracking-widest text-muted">Share your interests</Text>
            {others.map((p) => <Row key={p.id} p={p} />)}
          </>
        ) : null}

        {pending.length > 0 ? pending.map((p) => <Row key={p.id} p={p} />) : null}

        <View className="mt-6 flex-row items-center justify-between rounded-3xl bg-field p-4">
          <View className="flex-row items-center gap-2">
            <Eye size={16} color="#13111C" strokeWidth={2} />
            <Text className="font-inter-bold text-sm text-ink">You’re visible</Text>
            <Text className="font-inter text-sm text-muted">on this event</Text>
          </View>
          <Pressable
  onPress={() => router.push({ pathname: "/social/visibility/[id]", params: { id: id ?? "afro" } })}
>
  <Text className="font-inter-semibold text-sm text-brand">Change</Text>
</Pressable>
        </View>
      </ScrollView>
    </View>
  );
}