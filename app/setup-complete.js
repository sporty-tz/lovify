import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";
import GradientButton from "../components/GradientButton";

export default function SetupComplete() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[COLORS.primary, COLORS.accent]}
        style={styles.iconCircle}
      >
        <Ionicons name="checkmark-circle" size={48} color={COLORS.white} />
      </LinearGradient>

      <Text style={styles.h1}>You're All Set! 🎉</Text>
      <Text style={styles.sub}>
        Your profile is ready. Start exploring and find your perfect match
        today!
      </Text>

      <GradientButton
        onPress={() => router.replace("/(tabs)")}
        style={{ width: "100%" }}
      >
        <Text style={styles.btnText}>Start Exploring</Text>
        <Ionicons name="arrow-forward" size={20} color={COLORS.white} />
      </GradientButton>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 32,
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  h1: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 8,
  },
  sub: {
    fontSize: 14,
    color: COLORS.gray400,
    textAlign: "center",
    marginBottom: 32,
    lineHeight: 22,
  },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: "600" },
});
