import { useEffect, useState } from "react";
import { Pressable, Text, View } from "react-native";
import { Download, QrCode } from "lucide-react-native";

const COLORS = {
  blackRock: "#1A0B2E", // Figma: Black Rock (card background)
  violet10: "#33106B", // Figma: color/violet/10 (countdown tiles)
  tear: "#6A12DA",
  page: "#F7F5FB", // notch colour matches the page behind the card
  lilac: "#CFC6E6",
};

type Props = {
  title: string;
  time: string;
  venue: string;
  quantity: number;
  ticketName: string;
  startsAt?: string; // ISO date saved with the order
  onShowQR: () => void;
  onOpenDetail: () => void;
};

const pad = (n: number) => String(n).padStart(2, "0");

// TEMPORARY: if the order has no startsAt yet, count down from 3h 20m 14s
const FALLBACK_MS = (3 * 3600 + 20 * 60 + 14) * 1000;

function useCountdown(startsAt?: string) {
  const [target] = useState(() =>
    startsAt ? new Date(startsAt).getTime() : Date.now() + FALLBACK_MS
  );
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const total = Math.max(0, Math.floor((target - now) / 1000));
  return {
    hrs: Math.floor(total / 3600),
    min: Math.floor((total % 3600) / 60),
    sec: total % 60,
  };
}

function Tile({ value, label }: { value: number; label: string }) {
  return (
    <View
      className="h-[72px] w-[64px] items-center justify-center rounded-2xl"
      style={{ backgroundColor: COLORS.violet10 }}
    >
      <Text className="font-inter-bold text-3xl text-white">{pad(value)}</Text>
      <Text className="font-inter-semibold text-[10px] tracking-widest text-white/70">
        {label}
      </Text>
    </View>
  );
}

export function TicketHeroCard({
  title,
  time,
  venue,
  quantity,
  ticketName,
  startsAt,
  onShowQR,
  onOpenDetail,
}: Props) {
  const { hrs, min, sec } = useCountdown(startsAt);

  return (
    <View
      className="mt-6 rounded-[28px] p-5"
      style={{
        backgroundColor: COLORS.blackRock,
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 20,
        elevation: 6,
      }}
    >
      {/* Top row */}
      <View className="flex-row items-center justify-between">
        <Text className="font-inter-semibold text-sm tracking-wide text-lime">
          Tonight · starts in
        </Text>
        <View className="flex-row items-center gap-1 rounded-full bg-lime px-3 py-1.5">
          <Download size={14} color="#0B0812" strokeWidth={2.5} />
          <Text className="font-inter-bold text-xs text-ink">Offline</Text>
        </View>
      </View>

      {/* Countdown */}
      <View className="mt-4 flex-row gap-2">
        <Tile value={hrs} label="HRS" />
        <Tile value={min} label="MIN" />
        <Tile value={sec} label="SEC" />
      </View>

      {/* Title and details */}
      <Pressable onPress={onOpenDetail}>
        <Text className="mt-5 font-inter-bold text-2xl text-white">{title}</Text>
      </Pressable>
      <Text
        className="mt-1 font-inter text-sm leading-5"
        style={{ color: COLORS.lilac }}
      >
        Doors {time} · {venue} · {quantity} × {ticketName}
      </Text>

      {/* Tear line with notches */}
      <View className="mt-5 h-6 justify-center">
        <View
          style={{
            borderTopWidth: 2,
            borderTopColor: COLORS.tear,
            borderStyle: "dashed",
          }}
        />
        <View
          className="absolute -left-7 h-6 w-6 rounded-full"
          style={{ backgroundColor: COLORS.page }}
        />
        <View
          className="absolute -right-7 h-6 w-6 rounded-full"
          style={{ backgroundColor: COLORS.page }}
        />
      </View>

      {/* Footer */}
      <View className="mt-4 flex-row items-center justify-between">
        <Text
          className="font-inter text-sm"
          style={{ color: COLORS.lilac }}
        >
          Ticket 1 of {quantity}
        </Text>
        <Pressable
          onPress={onShowQR}
          className="h-14 flex-row items-center gap-2 rounded-full bg-lime px-5"
        >
          <QrCode size={20} color="#13111C" strokeWidth={2} />
          <Text className="font-inter-bold text-base text-ink">Show QR</Text>
        </Pressable>
      </View>
    </View>
  );
}