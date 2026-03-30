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

export default function LinkedAccounts() {
  const router = useRouter();

  const accounts = [
    {
      id: "google",
      icon: "logo-google",
      label: "Google",
      detail: "andrea@gmail.com",
      connected: true,
      color: "#DB4437",
    },
    {
      id: "facebook",
      icon: "logo-facebook",
      label: "Facebook",
      detail: "Andrea Ainsley",
      connected: true,
      color: "#4267B2",
    },
    {
      id: "apple",
      icon: "logo-apple",
      label: "Apple",
      detail: "Not connected",
      connected: false,
      color: COLORS.gray900,
    },
    {
      id: "twitter",
      icon: "logo-twitter",
      label: "Twitter",
      detail: "Not connected",
      connected: false,
      color: "#1DA1F2",
    },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Linked Accounts</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.desc}>
          Connect your social accounts for easier login and sharing.
        </Text>
        {accounts.map((a) => (
          <View key={a.id} style={styles.card}>
            <View style={styles.cardLeft}>
              <View
                style={[styles.iconWrap, { backgroundColor: a.color + "15" }]}
              >
                <Ionicons name={a.icon} size={24} color={a.color} />
              </View>
              <View>
                <Text style={styles.label}>{a.label}</Text>
                <Text style={styles.detail}>{a.detail}</Text>
              </View>
            </View>
            <TouchableOpacity
              style={[
                styles.actionBtn,
                a.connected ? styles.disconnectBtn : styles.connectBtn,
              ]}
            >
              <Text
                style={[
                  styles.actionText,
                  a.connected ? styles.disconnectText : styles.connectText,
                ]}
              >
                {a.connected ? "Disconnect" : "Connect"}
              </Text>
            </TouchableOpacity>
          </View>
        ))}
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
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  desc: { fontSize: 14, color: COLORS.gray500, marginBottom: 20 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    marginBottom: 10,
  },
  cardLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  label: { fontSize: 15, fontWeight: "600", color: COLORS.gray900 },
  detail: { fontSize: 12, color: COLORS.gray500, marginTop: 2 },
  actionBtn: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20 },
  connectBtn: { backgroundColor: "#FFE8EF" },
  disconnectBtn: { backgroundColor: COLORS.gray100 },
  actionText: { fontSize: 13, fontWeight: "600" },
  connectText: { color: COLORS.primary },
  disconnectText: { color: COLORS.gray600 },
});
