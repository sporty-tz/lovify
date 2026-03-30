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

const PLANS = [
  {
    id: "monthly",
    name: "Monthly",
    price: "$4.99",
    period: "/month",
    features: [
      "Unlimited AI characters",
      "Ad-free experience",
      "Priority replies",
      "Voice messages",
      "Custom themes",
    ],
    popular: false,
  },
  {
    id: "yearly",
    name: "Yearly",
    price: "$49.99",
    period: "/year",
    features: [
      "Everything in Monthly",
      "Save 17%",
      "Exclusive characters",
      "Early access to features",
      "Premium voice packs",
      "Priority support",
    ],
    popular: true,
  },
];

export default function UpgradePlan() {
  const router = useRouter();
  const [selected, setSelected] = useState("yearly");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Upgrade Plan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.subtitle}>
          Choose the plan that's right for you
        </Text>

        {PLANS.map((plan) => {
          const active = selected === plan.id;
          return (
            <TouchableOpacity
              key={plan.id}
              style={[styles.planCard, active && styles.planCardActive]}
              onPress={() => setSelected(plan.id)}
            >
              {plan.popular && (
                <View style={styles.popularBadge}>
                  <Text style={styles.popularText}>Best Value</Text>
                </View>
              )}
              <View style={styles.planTop}>
                <View>
                  <Text style={styles.planName}>{plan.name}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.planPrice}>{plan.price}</Text>
                    <Text style={styles.planPeriod}>{plan.period}</Text>
                  </View>
                </View>
                <View style={[styles.radio, active && styles.radioActive]}>
                  {active && <View style={styles.radioDot} />}
                </View>
              </View>
              <View style={styles.divider} />
              {plan.features.map((f) => (
                <View key={f} style={styles.featureRow}>
                  <Ionicons
                    name="checkmark-circle"
                    size={18}
                    color={active ? COLORS.primary : COLORS.gray400}
                  />
                  <Text style={styles.featureText}>{f}</Text>
                </View>
              ))}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={() => router.push("/choose-payment")}
          style={{ flex: 1 }}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.upgradeBtn}
          >
            <Text style={styles.upgradeBtnText}>Continue</Text>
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
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  subtitle: { fontSize: 14, color: COLORS.gray500, marginBottom: 20 },
  planCard: {
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    padding: 20,
    marginBottom: 16,
    position: "relative",
  },
  planCardActive: {
    borderColor: COLORS.primary,
    borderWidth: 2,
    backgroundColor: "#FFF8FA",
  },
  popularBadge: {
    position: "absolute",
    top: -10,
    right: 16,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
  },
  popularText: { fontSize: 11, fontWeight: "600", color: COLORS.white },
  planTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  planName: { fontSize: 18, fontWeight: "600", color: COLORS.gray900 },
  priceRow: { flexDirection: "row", alignItems: "baseline", marginTop: 4 },
  planPrice: { fontSize: 28, fontWeight: "700", color: COLORS.primary },
  planPeriod: { fontSize: 14, color: COLORS.gray500, marginLeft: 2 },
  radio: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    alignItems: "center",
    justifyContent: "center",
  },
  radioActive: { borderColor: COLORS.primary },
  radioDot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: COLORS.primary,
  },
  divider: { height: 1, backgroundColor: COLORS.gray100, marginVertical: 14 },
  featureRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  featureText: { fontSize: 14, color: COLORS.gray700 },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
  },
  upgradeBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  upgradeBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
