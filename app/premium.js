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

const PLANS = [
  {
    name: "Weekly",
    price: "$9.99",
    period: "/week",
    popular: false,
  },
  {
    name: "Monthly",
    price: "$19.99",
    period: "/month",
    popular: true,
    save: "Save 50%",
  },
  {
    name: "Yearly",
    price: "$99.99",
    period: "/year",
    popular: false,
    save: "Save 80%",
  },
];

const FEATURES = [
  { icon: "heart", text: "Unlimited Likes" },
  { icon: "eye", text: "See Who Likes You" },
  { icon: "flash", text: "Priority Matching" },
  { icon: "star", text: "5 Super Likes per Day" },
  { icon: "refresh", text: "Unlimited Rewinds" },
  { icon: "location", text: "Change Location" },
  { icon: "shield-checkmark", text: "Profile Verified Badge" },
  { icon: "trending-up", text: "Profile Boost" },
];

export default function Premium() {
  const router = useRouter();
  const [selected, setSelected] = React.useState(1);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.title}>Premium</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Crown icon */}
        <View style={styles.crownWrap}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.crown}
          >
            <Ionicons name="diamond" size={36} color={COLORS.white} />
          </LinearGradient>
          <Text style={styles.heading}>Lovify Premium</Text>
          <Text style={styles.subheading}>
            Unlock all features and find your perfect match faster
          </Text>
        </View>

        {/* Plans */}
        <View style={styles.plans}>
          {PLANS.map((p, i) => (
            <TouchableOpacity
              key={p.name}
              style={[styles.plan, selected === i && styles.planActive]}
              onPress={() => setSelected(i)}
            >
              {p.popular && (
                <View style={styles.popularTag}>
                  <Text style={styles.popularText}>Most Popular</Text>
                </View>
              )}
              <View
                style={[styles.radio, selected === i && styles.radioActive]}
              >
                {selected === i && <View style={styles.radioDot} />}
              </View>
              <View style={styles.planInfo}>
                <Text
                  style={[
                    styles.planName,
                    selected === i && styles.planNameActive,
                  ]}
                >
                  {p.name}
                </Text>
                {p.save && <Text style={styles.planSave}>{p.save}</Text>}
              </View>
              <Text
                style={[
                  styles.planPrice,
                  selected === i && styles.planPriceActive,
                ]}
              >
                {p.price}
                <Text style={styles.planPeriod}>{p.period}</Text>
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Features */}
        <View style={styles.features}>
          <Text style={styles.featTitle}>What's Included</Text>
          {FEATURES.map((f) => (
            <View key={f.text} style={styles.featItem}>
              <View style={styles.featIconWrap}>
                <Ionicons name={f.icon} size={18} color={COLORS.primary} />
              </View>
              <Text style={styles.featText}>{f.text}</Text>
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Subscribe */}
      <View style={styles.footer}>
        <TouchableOpacity activeOpacity={0.85}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.subBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.subText}>Subscribe Now</Text>
          </LinearGradient>
        </TouchableOpacity>
        <Text style={styles.terms}>Cancel anytime. Terms apply.</Text>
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
    paddingTop: 48,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  backBtn: { padding: 4 },
  title: { fontSize: 18, fontWeight: "700", color: COLORS.gray900 },
  content: { padding: 20, paddingBottom: 8 },
  crownWrap: { alignItems: "center", marginBottom: 28 },
  crown: {
    width: 72,
    height: 72,
    borderRadius: 36,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  heading: { fontSize: 24, fontWeight: "700", color: COLORS.gray900 },
  subheading: {
    fontSize: 14,
    color: COLORS.gray500,
    textAlign: "center",
    marginTop: 6,
    lineHeight: 20,
  },
  plans: { gap: 10, marginBottom: 28 },
  plan: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.gray100,
    position: "relative",
    overflow: "hidden",
  },
  planActive: {
    borderColor: COLORS.primary,
    backgroundColor: "rgba(233,30,99,0.04)",
  },
  popularTag: {
    position: "absolute",
    top: 0,
    right: 0,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderBottomLeftRadius: 10,
  },
  popularText: { fontSize: 10, fontWeight: "600", color: COLORS.white },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  radioActive: { borderColor: COLORS.primary },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  planInfo: { flex: 1 },
  planName: { fontSize: 15, fontWeight: "600", color: COLORS.gray800 },
  planNameActive: { color: COLORS.primary },
  planSave: { fontSize: 11, color: "#4CAF50", fontWeight: "500", marginTop: 2 },
  planPrice: { fontSize: 18, fontWeight: "700", color: COLORS.gray800 },
  planPriceActive: { color: COLORS.primary },
  planPeriod: { fontSize: 12, fontWeight: "400" },
  features: { marginBottom: 20 },
  featTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 14,
  },
  featItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray50,
  },
  featIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(233,30,99,0.08)",
    alignItems: "center",
    justifyContent: "center",
  },
  featText: { fontSize: 15, color: COLORS.gray700 },
  footer: {
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
    alignItems: "center",
  },
  subBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 80,
  },
  subText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
  terms: { fontSize: 12, color: COLORS.gray400, marginTop: 10 },
});
