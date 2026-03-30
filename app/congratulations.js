import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

const { width } = Dimensions.get("window");

export default function Congratulations() {
  const router = useRouter();

  const benefits = [
    "Unlimited AI characters",
    "Ad-free experience",
    "Priority replies",
    "Voice messages",
    "Custom themes",
    "Premium voice packs",
  ];

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {/* Success icon */}
        <View style={styles.iconWrap}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.iconCircle}
          >
            <Ionicons name="checkmark" size={48} color={COLORS.white} />
          </LinearGradient>
        </View>

        <Text style={styles.title}>Congratulations! 🎉</Text>
        <Text style={styles.subtitle}>Your subscription is now active</Text>

        {/* Benefits */}
        <View style={styles.benefitsCard}>
          <Text style={styles.benefitsTitle}>Your Premium Benefits</Text>
          {benefits.map((b) => (
            <View key={b} style={styles.benefitRow}>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color={COLORS.green}
              />
              <Text style={styles.benefitText}>{b}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={() => router.replace("/(tabs)")}
          style={{ flex: 1 }}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.doneBtn}
          >
            <Text style={styles.doneBtnText}>Start Exploring</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  iconWrap: { marginBottom: 24 },
  iconCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 8,
  },
  subtitle: { fontSize: 16, color: COLORS.gray500, marginBottom: 30 },
  benefitsCard: {
    width: "100%",
    backgroundColor: COLORS.gray50,
    borderRadius: 16,
    padding: 20,
  },
  benefitsTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 14,
  },
  benefitRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 10,
  },
  benefitText: { fontSize: 15, color: COLORS.gray700 },
  bottomBar: { paddingHorizontal: 20, paddingVertical: 16, paddingBottom: 32 },
  doneBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  doneBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
