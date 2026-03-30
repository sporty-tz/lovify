import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Switch } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

export default function AppAppearance() {
  const router = useRouter();
  const [darkMode, setDarkMode] = useState(false);
  const [theme, setTheme] = useState("system");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>App Appearance</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        {/* Theme options */}
        <Text style={styles.sectionLabel}>Theme</Text>
        <View style={styles.card}>
          {["light", "dark", "system"].map((t) => (
            <TouchableOpacity
              key={t}
              style={styles.themeRow}
              onPress={() => setTheme(t)}
            >
              <View style={styles.themeLeft}>
                <Ionicons
                  name={
                    t === "light"
                      ? "sunny"
                      : t === "dark"
                        ? "moon"
                        : "phone-portrait"
                  }
                  size={20}
                  color={COLORS.gray900}
                />
                <Text style={styles.themeLabel}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </View>
              <View style={[styles.radio, theme === t && styles.radioActive]}>
                {theme === t && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Language */}
        <Text style={styles.sectionLabel}>Language</Text>
        <TouchableOpacity
          style={styles.langRow}
          onPress={() => router.push("/select-language")}
        >
          <View style={styles.langLeft}>
            <Text style={{ fontSize: 22 }}>🇺🇸</Text>
            <Text style={styles.langLabel}>English</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
        </TouchableOpacity>

        {/* Notifications */}
        <Text style={styles.sectionLabel}>Notifications</Text>
        <View style={styles.card}>
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Push Notifications</Text>
            <Switch value={true} trackColor={{ true: COLORS.primary }} />
          </View>
          <View style={styles.sep} />
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Message Sounds</Text>
            <Switch value={true} trackColor={{ true: COLORS.primary }} />
          </View>
          <View style={styles.sep} />
          <View style={styles.switchRow}>
            <Text style={styles.switchLabel}>Vibration</Text>
            <Switch value={false} trackColor={{ true: COLORS.primary }} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.gray50 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 52,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: COLORS.gray900 },
  content: { paddingHorizontal: 16 },
  sectionLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.gray500,
    marginTop: 20,
    marginBottom: 8,
    marginLeft: 4,
    textTransform: "uppercase",
  },
  card: { backgroundColor: COLORS.white, borderRadius: 14, overflow: "hidden" },
  themeRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  themeLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  themeLabel: { fontSize: 15, color: COLORS.gray900 },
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
  langRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  langLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  langLabel: { fontSize: 15, color: COLORS.gray900 },
  switchRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  switchLabel: { fontSize: 15, color: COLORS.gray900 },
  sep: { height: 1, backgroundColor: COLORS.gray100, marginLeft: 16 },
});
