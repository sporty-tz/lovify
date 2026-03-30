import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../../constants/theme";
import { aiCharacters } from "../../constants/mockData";

const { width } = Dimensions.get("window");

const LEVELS = [
  { name: "Stranger", min: 0, max: 20, icon: "👋" },
  { name: "Acquaintance", min: 20, max: 40, icon: "🤝" },
  { name: "Close Friend", min: 40, max: 60, icon: "🫂" },
  { name: "Crush", min: 60, max: 80, icon: "💕" },
  { name: "Soulmate", min: 80, max: 100, icon: "💖" },
];

const BENEFITS = [
  {
    level: "Close Friend",
    items: [
      "Unlock deep conversations",
      "Share personal stories",
      "Get daily check-ins",
    ],
  },
  {
    level: "Crush",
    items: [
      "Exclusive flirty dialogues",
      "Send virtual gifts",
      "Unlock special date scenarios",
    ],
  },
  {
    level: "Soulmate",
    items: [
      "Full emotional intimacy",
      "Custom pet names",
      "Anniversary celebrations",
    ],
  },
];

export default function Progress() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const character =
    aiCharacters.find((c) => c.id.toString() === id) || aiCharacters[0];
  const pct = character.relationshipPct || 55;
  const currentLevel =
    LEVELS.find((l) => pct >= l.min && pct < l.max) || LEVELS[0];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Your Progress</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Heart avatar */}
        <View style={styles.avatarWrap}>
          <View style={styles.heartContainer}>
            <Image source={{ uri: character.image }} style={styles.avatar} />
          </View>
          <Text style={styles.charName}>{character.name}</Text>
          <Text style={styles.charMeta}>{character.occupation}</Text>
        </View>

        {/* Progress bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressRow}>
            <Text style={styles.levelIcon}>{currentLevel.icon}</Text>
            <Text style={styles.levelName}>{currentLevel.name}</Text>
          </View>
          <View style={styles.progressBarBg}>
            <LinearGradient
              colors={[COLORS.primary, COLORS.accent]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressBarFill, { width: `${pct}%` }]}
            />
          </View>
          <View style={styles.progressLabels}>
            <Text style={styles.pctText}>{pct}%</Text>
            <Text style={styles.nextLevel}>
              Next: {LEVELS[LEVELS.indexOf(currentLevel) + 1]?.name || "Max"}
            </Text>
          </View>
        </View>

        {/* Level milestones */}
        <View style={styles.milestonesSection}>
          <Text style={styles.sectionTitle}>Relationship Levels</Text>
          {LEVELS.map((l, i) => {
            const reached = pct >= l.min;
            return (
              <View key={l.name} style={styles.milestone}>
                <View
                  style={[
                    styles.milestoneIcon,
                    reached && styles.milestoneIconActive,
                  ]}
                >
                  <Text style={{ fontSize: 18 }}>{l.icon}</Text>
                </View>
                <View style={styles.milestoneInfo}>
                  <Text
                    style={[
                      styles.milestoneName,
                      reached && styles.milestoneNameActive,
                    ]}
                  >
                    {l.name}
                  </Text>
                  <Text style={styles.milestoneRange}>
                    {l.min}% – {l.max}%
                  </Text>
                </View>
                {reached && (
                  <Ionicons
                    name="checkmark-circle"
                    size={20}
                    color={COLORS.green}
                  />
                )}
              </View>
            );
          })}
        </View>

        {/* Benefits */}
        <View style={styles.benefitsSection}>
          <Text style={styles.sectionTitle}>Level Benefits</Text>
          {BENEFITS.map((b) => (
            <View key={b.level} style={styles.benefitCard}>
              <Text style={styles.benefitLevel}>{b.level}</Text>
              {b.items.map((item) => (
                <View key={item} style={styles.benefitRow}>
                  <Ionicons name="star" size={14} color={COLORS.star} />
                  <Text style={styles.benefitText}>{item}</Text>
                </View>
              ))}
            </View>
          ))}
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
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
  scroll: { paddingHorizontal: 20 },
  avatarWrap: { alignItems: "center", marginTop: 10, marginBottom: 24 },
  heartContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    overflow: "hidden",
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  avatar: { width: "100%", height: "100%", resizeMode: "cover" },
  charName: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.gray900,
    marginTop: 12,
  },
  charMeta: { fontSize: 14, color: COLORS.gray500, marginTop: 2 },
  progressSection: { marginBottom: 28 },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 10,
  },
  levelIcon: { fontSize: 22 },
  levelName: { fontSize: 18, fontWeight: "600", color: COLORS.gray900 },
  progressBarBg: {
    height: 10,
    borderRadius: 5,
    backgroundColor: COLORS.gray100,
    overflow: "hidden",
  },
  progressBarFill: { height: "100%", borderRadius: 5 },
  progressLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 6,
  },
  pctText: { fontSize: 14, fontWeight: "600", color: COLORS.primary },
  nextLevel: { fontSize: 13, color: COLORS.gray500 },
  milestonesSection: { marginBottom: 28 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 14,
  },
  milestone: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  milestoneIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray100,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  milestoneIconActive: { backgroundColor: "#FFE8EF" },
  milestoneInfo: { flex: 1 },
  milestoneName: { fontSize: 15, fontWeight: "500", color: COLORS.gray500 },
  milestoneNameActive: { color: COLORS.gray900 },
  milestoneRange: { fontSize: 12, color: COLORS.gray400, marginTop: 2 },
  benefitsSection: { marginBottom: 20 },
  benefitCard: {
    backgroundColor: COLORS.gray50,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  benefitLevel: {
    fontSize: 15,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 8,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 4,
  },
  benefitText: { fontSize: 13, color: COLORS.gray700 },
});
