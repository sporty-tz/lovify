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

export default function ReviewSummary() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Review Summary</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Plan details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Plan Details</Text>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Plan</Text>
            <Text style={styles.cardValue}>Premium Yearly</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Duration</Text>
            <Text style={styles.cardValue}>12 months</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Price</Text>
            <Text style={styles.cardValue}>$49.99/year</Text>
          </View>
        </View>

        {/* Payment method */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Payment Method</Text>
          <View style={styles.paymentRow}>
            <View style={styles.paymentIcon}>
              <Ionicons name="logo-paypal" size={22} color="#003087" />
            </View>
            <View>
              <Text style={styles.paymentName}>PayPal</Text>
              <Text style={styles.paymentDetail}>andrea@email.com</Text>
            </View>
          </View>
        </View>

        {/* Order summary */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Order Summary</Text>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Subtotal</Text>
            <Text style={styles.cardValue}>$49.99</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Tax</Text>
            <Text style={styles.cardValue}>$0.00</Text>
          </View>
          <View style={styles.cardRow}>
            <Text style={styles.cardLabel}>Discount</Text>
            <Text style={[styles.cardValue, { color: COLORS.green }]}>
              -$0.00
            </Text>
          </View>
          <View style={styles.totalDivider} />
          <View style={styles.cardRow}>
            <Text style={styles.totalLabel}>Total</Text>
            <Text style={styles.totalValue}>$49.99</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={() => router.push("/congratulations")}
          style={{ flex: 1 }}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.payBtn}
          >
            <Text style={styles.payBtnText}>Confirm & Pay</Text>
          </LinearGradient>
        </TouchableOpacity>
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
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 14,
  },
  cardRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  cardLabel: { fontSize: 14, color: COLORS.gray500 },
  cardValue: { fontSize: 14, fontWeight: "500", color: COLORS.gray900 },
  paymentRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  paymentIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#EEF2FF",
    alignItems: "center",
    justifyContent: "center",
  },
  paymentName: { fontSize: 15, fontWeight: "600", color: COLORS.gray900 },
  paymentDetail: { fontSize: 12, color: COLORS.gray500, marginTop: 2 },
  totalDivider: {
    height: 1,
    backgroundColor: COLORS.gray100,
    marginVertical: 10,
  },
  totalLabel: { fontSize: 16, fontWeight: "700", color: COLORS.gray900 },
  totalValue: { fontSize: 18, fontWeight: "700", color: COLORS.primary },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 32,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
  },
  payBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  payBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
