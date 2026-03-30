import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

const ALL_INTERESTS = [
  "🎵 Music",
  "🎬 Movies",
  "📖 Reading",
  "🎮 Gaming",
  "✈️ Travel",
  "📸 Photography",
  "🎨 Art",
  "💃 Dancing",
  "🍳 Cooking",
  "🏋️ Fitness",
  "🧘 Yoga",
  "🏖️ Beach",
  "⚽ Sports",
  "🎭 Theater",
  "🎤 Singing",
  "🐶 Pets",
  "🌿 Nature",
  "🎯 Archery",
  "🚴 Cycling",
  "🏄 Surfing",
  "📝 Writing",
  "🎸 Guitar",
  "🎹 Piano",
  "🏃 Running",
  "🧗 Climbing",
  "🍷 Wine",
  "☕ Coffee",
  "🎧 Podcasts",
  "🧩 Puzzles",
  "🎲 Board Games",
  "🌸 Gardening",
  "🎪 Festivals",
  "🍦 Desserts",
  "🎥 Vlogging",
  "💅 Fashion",
];

export default function AddInterests() {
  const router = useRouter();
  const [selected, setSelected] = useState([]);

  const toggle = (item) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add Interests</Text>
        <View style={{ width: 24 }} />
      </View>

      <Text style={styles.subtitle}>
        Select interests for your AI character
      </Text>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <View style={styles.grid}>
          {ALL_INTERESTS.map((item) => {
            const active = selected.includes(item);
            return (
              <TouchableOpacity
                key={item}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => toggle(item)}
              >
                <Text
                  style={[styles.chipText, active && styles.chipTextActive]}
                >
                  {item}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
        <View style={{ height: 100 }} />
      </ScrollView>

      <View style={styles.bottomBar}>
        <Text style={styles.countText}>{selected.length} selected</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.doneBtn}
          >
            <Text style={styles.doneBtnText}>Done</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: COLORS.gray900 },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray500,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  scroll: { paddingHorizontal: 20 },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
  },
  chipActive: { borderColor: COLORS.primary, backgroundColor: "#FFE8EF" },
  chipText: { fontSize: 14, color: COLORS.gray600 },
  chipTextActive: { color: COLORS.primary, fontWeight: "600" },
  bottomBar: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 32,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
  },
  countText: { fontSize: 14, color: COLORS.gray500 },
  doneBtn: { paddingHorizontal: 32, paddingVertical: 12, borderRadius: 24 },
  doneBtnText: { fontSize: 15, fontWeight: "600", color: COLORS.white },
});
