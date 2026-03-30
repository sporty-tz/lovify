import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Linking,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

const CHANNELS = [
  {
    icon: "mail",
    label: "Email Support",
    detail: "support@lovify.com",
    color: COLORS.primary,
    action: "mailto:support@lovify.com",
  },
  {
    icon: "logo-whatsapp",
    label: "WhatsApp",
    detail: "+1 234 567 890",
    color: "#25D366",
    action: null,
  },
  {
    icon: "logo-facebook",
    label: "Facebook",
    detail: "@LovifyApp",
    color: "#4267B2",
    action: null,
  },
  {
    icon: "logo-twitter",
    label: "Twitter",
    detail: "@lovify",
    color: "#1DA1F2",
    action: null,
  },
  {
    icon: "logo-instagram",
    label: "Instagram",
    detail: "@lovify.app",
    color: "#E4405F",
    action: null,
  },
];

export default function ContactSupport() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Contact Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Ionicons
              name="chatbubble-ellipses"
              size={36}
              color={COLORS.primary}
            />
          </View>
          <Text style={styles.heroTitle}>We're here to help!</Text>
          <Text style={styles.heroSub}>
            Choose your preferred channel to reach us. We typically respond
            within 24 hours.
          </Text>
        </View>

        {CHANNELS.map((ch) => (
          <TouchableOpacity
            key={ch.label}
            style={styles.channelCard}
            onPress={() => ch.action && Linking.openURL(ch.action)}
          >
            <View
              style={[styles.channelIcon, { backgroundColor: ch.color + "15" }]}
            >
              <Ionicons name={ch.icon} size={24} color={ch.color} />
            </View>
            <View style={styles.channelInfo}>
              <Text style={styles.channelLabel}>{ch.label}</Text>
              <Text style={styles.channelDetail}>{ch.detail}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
          </TouchableOpacity>
        ))}

        <View style={styles.hours}>
          <Ionicons name="time" size={16} color={COLORS.gray500} />
          <Text style={styles.hoursText}>
            Support hours: Mon–Fri, 9 AM – 6 PM EST
          </Text>
        </View>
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
  hero: { alignItems: "center", paddingVertical: 24, marginBottom: 8 },
  heroIcon: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#FFE8EF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  heroTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 6,
  },
  heroSub: { fontSize: 14, color: COLORS.gray500, textAlign: "center" },
  channelCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    marginBottom: 10,
  },
  channelIcon: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  channelInfo: { flex: 1 },
  channelLabel: { fontSize: 15, fontWeight: "600", color: COLORS.gray900 },
  channelDetail: { fontSize: 13, color: COLORS.gray500, marginTop: 2 },
  hours: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 20,
    marginBottom: 30,
  },
  hoursText: { fontSize: 13, color: COLORS.gray500 },
});
