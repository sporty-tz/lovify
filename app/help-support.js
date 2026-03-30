import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

const SECTIONS = [
  { icon: "help-circle", label: "FAQ", route: "/faq", color: COLORS.blue },
  {
    icon: "chatbubbles",
    label: "Contact Support",
    route: "/contact-support",
    color: COLORS.green,
  },
  {
    icon: "shield-checkmark",
    label: "Privacy Policy",
    route: "/privacy-policy",
    color: COLORS.primary,
  },
  {
    icon: "document-text",
    label: "Terms of Service",
    route: "/terms-of-service",
    color: COLORS.yellow,
  },
  {
    icon: "information-circle",
    label: "About Lovify",
    route: null,
    color: "#9C27B0",
  },
];

export default function HelpSupport() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Hero */}
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons name="headset" size={40} color={COLORS.primary} />
          </View>
          <Text style={styles.heroTitle}>How can we help you?</Text>
          <Text style={styles.heroSub}>
            Find answers to your questions or reach out to our support team.
          </Text>
        </View>

        {/* Menu */}
        <View style={styles.card}>
          {SECTIONS.map((s, i) => (
            <View key={s.label}>
              <TouchableOpacity
                style={styles.row}
                onPress={() => s.route && router.push(s.route)}
                disabled={!s.route}
              >
                <View
                  style={[styles.iconWrap, { backgroundColor: s.color + "15" }]}
                >
                  <Ionicons name={s.icon} size={22} color={s.color} />
                </View>
                <Text style={styles.rowLabel}>{s.label}</Text>
                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color={COLORS.gray400}
                />
              </TouchableOpacity>
              {i < SECTIONS.length - 1 && <View style={styles.sep} />}
            </View>
          ))}
        </View>

        <Text style={styles.version}>Lovify v1.0.0</Text>
      </ScrollView>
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
  scroll: { paddingHorizontal: 16, paddingTop: 8 },
  hero: { alignItems: "center", paddingVertical: 30 },
  heroIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#FFE8EF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heroTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 8,
  },
  heroSub: {
    fontSize: 14,
    color: COLORS.gray500,
    textAlign: "center",
    paddingHorizontal: 20,
  },
  card: { backgroundColor: COLORS.white, borderRadius: 14, overflow: "hidden" },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 14,
    gap: 12,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { flex: 1, fontSize: 15, color: COLORS.gray900, fontWeight: "500" },
  sep: { height: 1, backgroundColor: COLORS.gray100, marginLeft: 68 },
  version: {
    textAlign: "center",
    fontSize: 13,
    color: COLORS.gray400,
    marginTop: 30,
    marginBottom: 20,
  },
});
