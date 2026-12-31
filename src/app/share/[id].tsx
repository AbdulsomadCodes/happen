import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Image } from "expo-image";
import { router, useLocalSearchParams } from "expo-router";
import * as Clipboard from "expo-clipboard";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Check, MessageSquare, MoreHorizontal, Share2, X } from "lucide-react-native";
import { getPerson } from "../../lib/people";

// TEMPORARY: the link and invite list are fixed until the event store and invites API exist
const LINK = "happen.africa/e/roof-14dec";
const INVITEES = [
  { personId: "kemi", note: "Into Music" },
  { personId: "kwame", note: "You went together in Nov" },
];

const ACTIONS = [
  { key: "whatsapp", label: "WhatsApp", icon: MessageSquare },
  { key: "messages", label: "Messages", icon: MessageSquare },
  { key: "instagram", label: "Instagram", icon: Share2 },
  { key: "more", label: "More", icon: MoreHorizontal },
];

export default function ShareSheet() {
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [copied, setCopied] = useState(false);
  const [invited, setInvited] = useState<Record<string, boolean>>({});

  const close = () => router.back();

  const copy = async () => {
    await Clipboard.setStringAsync(`https://${LINK}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <View className="flex-1 justify-end">
      <Pressable
        onPress={close}
        className="absolute inset-0"
        style={{ backgroundColor: "rgba(11, 8, 18, 0.45)" }}
      />

      <View
        className="rounded-t-[32px] bg-surface px-6 pt-3"
        style={{ paddingBottom: insets.bottom + 16 }}
      >
        <View className="mb-4 h-1 w-12 self-center rounded-full bg-line" />

        <View className="flex-row items-center justify-between">
          <Text className="font-inter-bold text-xl text-ink">Share this event</Text>
          <Pressable onPress={close} className="h-10 w-10 items-center justify-center rounded-full bg-field">
            <X size={18} color="#13111C" strokeWidth={2} />
          </Pressable>
        </View>

        {/* Link with copy */}
        <View className="mt-4 flex-row items-center justify-between rounded-2xl bg-field py-3 pl-4 pr-2">
          <Text className="flex-1 font-inter text-sm text-muted" numberOfLines={1}>{LINK}</Text>
          <Pressable
            onPress={copy}
            className="h-10 items-center justify-center rounded-full border-2 border-line bg-card px-4"
          >
            <Text className="font-inter-bold text-sm text-ink">{copied ? "Copied" : "Copy"}</Text>
          </Pressable>
        </View>

        {/* Share targets */}
        <View className="mt-5 flex-row justify-between">
          {ACTIONS.map((a) => {
            const Icon = a.icon;
            return (
              <Pressable key={a.key} onPress={() => {}} className="items-center gap-2">
                <View className="h-14 w-14 items-center justify-center rounded-2xl bg-field">
                  <Icon size={22} color="#13111C" strokeWidth={2} />
                </View>
                <Text className="font-inter text-xs text-ink">{a.label}</Text>
              </Pressable>
            );
          })}
        </View>

        {/* Invite connections */}
        <Text className="mt-6 font-inter-semibold text-xs uppercase tracking-widest text-muted">
          Invite connections
        </Text>
        <View className="mt-2">
          {INVITEES.map((i, idx) => {
            const p = getPerson(i.personId);
            if (!p) return null;
            const done = !!invited[i.personId];
            return (
              <View
                key={i.personId}
                className={`flex-row items-center gap-3 py-3 ${idx < INVITEES.length - 1 ? "border-b border-hairline" : ""}`}
              >
                <View className="rounded-full border-2 border-lime p-[1px]">
                  <Image source={p.photo} style={{ width: 44, height: 44, borderRadius: 22 }} contentFit="cover" />
                </View>
                <View className="flex-1">
                  <Text className="font-inter-bold text-base text-ink">{p.name}</Text>
                  <Text className="mt-0.5 font-inter text-sm text-muted">{i.note}</Text>
                </View>
                {done ? (
                  <View className="flex-row items-center gap-1.5 rounded-full bg-field px-4 py-2.5">
                    <Check size={14} color="#5E5A74" strokeWidth={2.5} />
                    <Text className="font-inter-bold text-sm text-muted">Invited</Text>
                  </View>
                ) : (
                  <Pressable
                    onPress={() => setInvited((m) => ({ ...m, [i.personId]: true }))}
                    className="rounded-full bg-brand px-5 py-2.5"
                  >
                    <Text className="font-inter-bold text-sm text-white">Invite</Text>
                  </Pressable>
                )}
              </View>
            );
          })}
        </View>
      </View>
    </View>
  );
}