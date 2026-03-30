import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

const VOICES = [
  { id: "v1", name: "Sophia", accent: "American", tone: "Warm & Friendly" },
  { id: "v2", name: "Luna", accent: "British", tone: "Elegant & Calm" },
  { id: "v3", name: "Aria", accent: "Australian", tone: "Cheerful & Playful" },
  {
    id: "v4",
    name: "Elena",
    accent: "Spanish",
    tone: "Passionate & Energetic",
  },
  { id: "v5", name: "Sakura", accent: "Japanese", tone: "Soft & Gentle" },
  { id: "v6", name: "Mila", accent: "French", tone: "Romantic & Smooth" },
];

export default function SelectVoice() {
  const router = useRouter();
  const [selected, setSelected] = useState("v1");
  const [playing, setPlaying] = useState(null);

  const togglePlay = (id) => {
    setPlaying(playing === id ? null : id);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Select Voice</Text>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subtitle}>Choose a voice for your AI character</Text>

      <FlatList
        data={VOICES}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const isSelected = selected === item.id;
          const isPlaying = playing === item.id;
          return (
            <TouchableOpacity
              style={[styles.card, isSelected && styles.cardActive]}
              onPress={() => setSelected(item.id)}
            >
              <View style={styles.cardLeft}>
                <View
                  style={[styles.avatar, isSelected && styles.avatarActive]}
                >
                  <Ionicons
                    name="mic"
                    size={20}
                    color={isSelected ? COLORS.white : COLORS.gray400}
                  />
                </View>
                <View>
                  <Text
                    style={[
                      styles.voiceName,
                      isSelected && styles.voiceNameActive,
                    ]}
                  >
                    {item.name}
                  </Text>
                  <Text style={styles.voiceMeta}>
                    {item.accent} • {item.tone}
                  </Text>
                </View>
              </View>
              <View style={styles.cardRight}>
                <TouchableOpacity
                  style={styles.playBtn}
                  onPress={() => togglePlay(item.id)}
                >
                  <Ionicons
                    name={isPlaying ? "pause" : "play"}
                    size={18}
                    color={isSelected ? COLORS.primary : COLORS.gray500}
                  />
                </TouchableOpacity>
                <View style={[styles.radio, isSelected && styles.radioActive]}>
                  {isSelected && <View style={styles.radioDot} />}
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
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
  doneText: { fontSize: 15, fontWeight: "600", color: COLORS.primary },
  subtitle: {
    fontSize: 14,
    color: COLORS.gray500,
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  list: { paddingHorizontal: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
  },
  cardActive: { borderColor: COLORS.primary, backgroundColor: "#FFF0F5" },
  cardLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.gray200,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarActive: { backgroundColor: COLORS.primary },
  voiceName: { fontSize: 15, fontWeight: "600", color: COLORS.gray900 },
  voiceNameActive: { color: COLORS.primary },
  voiceMeta: { fontSize: 12, color: COLORS.gray500, marginTop: 2 },
  cardRight: { flexDirection: "row", alignItems: "center", gap: 12 },
  playBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    alignItems: "center",
    justifyContent: "center",
  },
  radioActive: { borderColor: COLORS.primary },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
});
