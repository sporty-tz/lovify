import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

export default function AccountSecurity() {
  const router = useRouter();
  const [biometric, setBiometric] = useState(false);
  const [twoFA, setTwoFA] = useState(true);
  const [googleAuth, setGoogleAuth] = useState(false);

  const Row = ({ icon, label, right, onPress }) => (
    <TouchableOpacity style={styles.row} onPress={onPress} disabled={!onPress}>
      <View style={styles.rowLeft}>
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={20} color={COLORS.primary} />
        </View>
        <Text style={styles.rowLabel}>{label}</Text>
      </View>
      {right}
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Account & Security</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.sectionLabel}>Security</Text>
        <View style={styles.card}>
          <Row
            icon="finger-print"
            label="Biometric Login"
            right={
              <Switch
                value={biometric}
                onValueChange={setBiometric}
                trackColor={{ true: COLORS.primary }}
              />
            }
          />
          <View style={styles.sep} />
          <Row
            icon="shield-checkmark"
            label="Two-Factor Authentication"
            right={
              <Switch
                value={twoFA}
                onValueChange={setTwoFA}
                trackColor={{ true: COLORS.primary }}
              />
            }
          />
          <View style={styles.sep} />
          <Row
            icon="key"
            label="Google Authenticator"
            right={
              <Switch
                value={googleAuth}
                onValueChange={setGoogleAuth}
                trackColor={{ true: COLORS.primary }}
              />
            }
          />
        </View>

        <Text style={styles.sectionLabel}>Password</Text>
        <View style={styles.card}>
          <Row
            icon="lock-closed"
            label="Change Password"
            right={
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.gray400}
              />
            }
            onPress={() => {}}
          />
        </View>

        <Text style={styles.sectionLabel}>Devices</Text>
        <View style={styles.card}>
          <Row
            icon="phone-portrait"
            label="Manage Devices"
            right={
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.gray400}
              />
            }
            onPress={() => {}}
          />
          <View style={styles.sep} />
          <Row
            icon="log-out"
            label="Sign Out All Devices"
            right={
              <Ionicons
                name="chevron-forward"
                size={18}
                color={COLORS.gray400}
              />
            }
            onPress={() => {}}
          />
        </View>

        <Text style={styles.sectionLabel}>Danger Zone</Text>
        <View style={styles.card}>
          <Row
            icon="trash"
            label="Deactivate Account"
            right={
              <Ionicons name="chevron-forward" size={18} color={COLORS.red} />
            }
            onPress={() => {}}
          />
          <View style={styles.sep} />
          <Row
            icon="close-circle"
            label="Delete Account"
            right={
              <Ionicons name="chevron-forward" size={18} color={COLORS.red} />
            }
            onPress={() => {}}
          />
        </View>

        <View style={{ height: 40 }} />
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
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#FFE8EF",
    alignItems: "center",
    justifyContent: "center",
  },
  rowLabel: { fontSize: 15, color: COLORS.gray900 },
  sep: { height: 1, backgroundColor: COLORS.gray100, marginLeft: 64 },
});
