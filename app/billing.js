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
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

export default function Billing() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Billing & Subscriptions</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Current Plan */}
        <LinearGradient
          colors={[COLORS.primary, COLORS.accent]}
          style={styles.planCard}
        >
          <View style={styles.planHeader}>
            <Text style={styles.planBadge}>Current Plan</Text>
            <Ionicons name="diamond" size={20} color={COLORS.white} />
          </View>
          <Text style={styles.planName}>Premium Monthly</Text>
          <Text style={styles.planPrice}>$4.99/month</Text>
          <View style={styles.planDivider} />
          <View style={styles.planRow}>
            <Text style={styles.planLabel}>Next billing date</Text>
            <Text style={styles.planValue}>Jan 15, 2025</Text>
          </View>
          <View style={styles.planRow}>
            <Text style={styles.planLabel}>Payment method</Text>
            <Text style={styles.planValue}>Visa •••• 8912</Text>
          </View>
        </LinearGradient>

        {/* Billing history */}
        <Text style={styles.sectionTitle}>Billing History</Text>
        {[
          { date: "Dec 15, 2024", amount: "$4.99", status: "Paid" },
          { date: "Nov 15, 2024", amount: "$4.99", status: "Paid" },
          { date: "Oct 15, 2024", amount: "$4.99", status: "Paid" },
        ].map((item, i) => (
          <View key={i} style={styles.historyRow}>
            <View>
              <Text style={styles.historyDate}>{item.date}</Text>
              <Text style={styles.historyAmount}>{item.amount}</Text>
            </View>
            <View style={styles.paidBadge}>
              <Text style={styles.paidText}>{item.status}</Text>
            </View>
          </View>
        ))}

        {/* Actions */}
        <View style={styles.actionsSection}>
          <TouchableOpacity
            style={styles.actionRow}
            onPress={() => router.push("/upgrade-plan")}
          >
            <View style={styles.actionLeft}>
              <Ionicons
                name="arrow-up-circle"
                size={20}
                color={COLORS.primary}
              />
              <Text style={styles.actionLabel}>Upgrade Plan</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
          </TouchableOpacity>
          <View style={styles.sep} />
          <TouchableOpacity style={styles.actionRow}>
            <View style={styles.actionLeft}>
              <Ionicons name="close-circle" size={20} color={COLORS.red} />
              <Text style={[styles.actionLabel, { color: COLORS.red }]}>
                Cancel Subscription
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray400} />
          </TouchableOpacity>
        </View>

        <View style={{ height: 40 }} />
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
  planCard: { borderRadius: 16, padding: 20, marginBottom: 24 },
  planHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  planBadge: {
    fontSize: 12,
    fontWeight: "600",
    color: "rgba(255,255,255,0.8)",
  },
  planName: { fontSize: 22, fontWeight: "700", color: COLORS.white },
  planPrice: { fontSize: 16, color: "rgba(255,255,255,0.9)", marginTop: 4 },
  planDivider: {
    height: 1,
    backgroundColor: "rgba(255,255,255,0.2)",
    marginVertical: 14,
  },
  planRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  planLabel: { fontSize: 13, color: "rgba(255,255,255,0.7)" },
  planValue: { fontSize: 13, fontWeight: "600", color: COLORS.white },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 14,
  },
  historyRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  historyDate: { fontSize: 14, color: COLORS.gray900 },
  historyAmount: { fontSize: 13, color: COLORS.gray500, marginTop: 2 },
  paidBadge: {
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  paidText: { fontSize: 12, fontWeight: "500", color: COLORS.green },
  actionsSection: {
    marginTop: 24,
    backgroundColor: COLORS.gray50,
    borderRadius: 14,
    overflow: "hidden",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  actionLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  actionLabel: { fontSize: 15, color: COLORS.gray900 },
  sep: { height: 1, backgroundColor: COLORS.gray100, marginLeft: 46 },
});
