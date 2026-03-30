import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import GradientButton from "../components/GradientButton";
import InputField from "../components/InputField";
import { useAuth } from "../contexts/AuthContext";

export default function ForgotPassword() {
  const router = useRouter();
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = async () => {
    if (!email.trim()) return Alert.alert("Error", "Please enter your email");
    setIsLoading(true);
    const { error } = await resetPassword(email.trim());
    setIsLoading(false);
    if (error) {
      Alert.alert("Error", error.message);
    } else {
      Alert.alert("Email Sent", "Check your inbox for a password reset link.", [
        { text: "OK", onPress: () => router.push("/login") },
      ]);
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color={COLORS.gray700} />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.h1}>Forgot Your Password? 🔑</Text>
        <Text style={styles.sub}>
          Enter the email associated with your account, and we'll send you a
          verification code.
        </Text>

        <Text style={styles.label}>Your Registered Email</Text>
        <InputField
          icon="mail-outline"
          placeholder="andrea@lovifydate.com"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <GradientButton onPress={handleReset} disabled={isLoading}>
          {isLoading ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.btnText}>Send Reset Link</Text>
          )}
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
