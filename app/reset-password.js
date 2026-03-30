import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import GradientButton from "../components/GradientButton";
import InputField from "../components/InputField";

export default function ResetPassword() {
  const router = useRouter();
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color={COLORS.gray700} />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.h1}>Secure Your Account 🔒</Text>
        <Text style={styles.sub}>
          Create a new password to secure your account. Make it strong and
          unique.
        </Text>

        <Text style={styles.label}>New Password</Text>
        <InputField
          icon="lock-closed-outline"
          placeholder="Enter new password"
          secureTextEntry={!showNew}
          rightIcon={showNew ? "eye-off-outline" : "eye-outline"}
          onRightIconPress={() => setShowNew(!showNew)}
        />

        <Text style={styles.label}>Confirm Password</Text>
        <InputField
          icon="lock-closed-outline"
          placeholder="Re-enter new password"
          secureTextEntry={!showConfirm}
          rightIcon={showConfirm ? "eye-off-outline" : "eye-outline"}
          onRightIconPress={() => setShowConfirm(!showConfirm)}
        />

        <GradientButton
          onPress={() => router.replace("/login")}
          style={{ marginTop: 16 }}
        >
          <Text style={styles.btnText}>Reset Password</Text>
        </GradientButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  back: { padding: 16, paddingTop: 50 },
  content: { paddingHorizontal: 24 },
  h1: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 8,
  },
  sub: {
    fontSize: 14,
    color: COLORS.gray400,
    marginBottom: 32,
    lineHeight: 22,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.gray700,
    marginBottom: 6,
  },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: "600" },
});
