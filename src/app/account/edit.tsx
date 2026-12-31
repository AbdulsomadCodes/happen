import { useState } from "react";
import { Pressable, ScrollView, Text, TextInput, View } from "react-native";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ChevronDown, ChevronLeft, Plus } from "lucide-react-native";
import { MY_INTERESTS } from "../../lib/people";

const ALL_INTERESTS = ["Music", "Food", "Art", "Comedy", "Nightlife", "Wellness"];
const BIO_MAX = 120;

// TEMPORARY: your own profile photo
const ME = require("../../../assets/images/avatar-tunde-2.png");

export default function EditProfile() {
  const insets = useSafeAreaInsets();
  const [name, setName] = useState("Toheeb Wahab");
  const [bio, setBio] = useState("Live music, good food, better company.");
  const [city] = useState("Lagos, Nigeria");
  const [picked, setPicked] = useState<string[]>(MY_INTERESTS);

  const toggle = (i: string) =>
    setPicked((p) => (p.includes(i) ? p.filter((x) => x !== i) : [...p, i]));

  const save = () => {
    // TEMPORARY: save to your profile store or API here
    router.back();
  };

  return (
    <View className="flex-1 bg-surface" style={{ paddingTop: insets.top + 8, paddingBottom: insets.bottom + 16 }}>
      <View className="flex-row items-center justify-between px-6">
        <Pressable
          onPress={() => router.back()}
          className="h-12 w-12 items-center justify-center rounded-full border border-hairline bg-white"
        >
          <ChevronLeft size={22} color="#13111C" strokeWidth={2} />
        </Pressable>
        <Text className="font-inter-bold text-lg text-ink">Edit profile</Text>
        <Pressable onPress={save} className="px-1">
          <Text className="font-inter-bold text-base text-brand">Save</Text>
        </Pressable>
      </View>

      <ScrollView className="mt-6" contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 24 }}>
        <View className="items-center">
          <View>
            <Image source={ME} style={{ width: 112, height: 112, borderRadius: 56 }} contentFit="cover" />
            <View className="absolute -bottom-1 -right-1 h-10 w-10 items-center justify-center rounded-full bg-brand">
              <Plus size={20} color="#FFFFFF" strokeWidth={2.5} />
            </View>
          </View>
          <Pressable onPress={() => {}} className="mt-3">
            <Text className="font-inter-semibold text-sm text-brand">Change photo</Text>
          </Pressable>
        </View>

        <Text className="mt-6 font-inter-semibold text-sm text-ink">Name</Text>
        <TextInput
          value={name}
          onChangeText={setName}
          className="mt-2 rounded-2xl border-2 border-line bg-white px-4 py-3.5 font-inter text-base text-ink"
        />

        <Text className="mt-5 font-inter-semibold text-sm text-ink">Short bio</Text>
        <TextInput
          value={bio}
          onChangeText={(t) => setBio(t.slice(0, BIO_MAX))}
          multiline
          className="mt-2 rounded-2xl border-2 border-line bg-white px-4 py-3.5 font-inter text-base text-ink"
        />
        <Text className="mt-1 font-inter text-xs text-muted">
          {bio.length} / {BIO_MAX}
        </Text>

        <Text className="mt-5 font-inter-semibold text-sm text-ink">City</Text>
        {/* TEMPORARY: city picker not built. Tapping does nothing yet */}
        <Pressable
          onPress={() => {}}
          className="mt-2 flex-row items-center justify-between rounded-2xl border-2 border-line bg-white px-4 py-3.5"
        >
          <Text className="font-inter text-base text-ink">{city}</Text>
          <ChevronDown size={20} color="#13111C" strokeWidth={2} />
        </Pressable>

        <Text className="mt-5 font-inter-semibold text-sm text-ink">Interests</Text>
        <View className="mt-2 flex-row flex-wrap gap-2">
          {ALL_INTERESTS.map((i) => {
            const on = picked.includes(i);
            return (
              <Pressable
                key={i}
                onPress={() => toggle(i)}
                className={`rounded-full border-2 px-4 py-2 ${on ? "border-night bg-night" : "border-line bg-white"}`}
              >
                <Text className={`font-inter-semibold text-sm ${on ? "text-white" : "text-ink"}`}>{i}</Text>
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}