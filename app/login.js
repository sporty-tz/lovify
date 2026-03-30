import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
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

export default function Login() {
  const router = useRouter();
  const { signIn } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignIn = async () => {
    if (!email.trim()) return Alert.alert("Error", "Please enter your email");
    if (!password) return Alert.alert("Error", "Please enter your password");

    setIsLoading(true);
    const { error } = await signIn(email.trim(), password);
    setIsLoading(false);

    if (error) {
      Alert.alert("Sign In Failed", error.message);
    } else {
      router.replace("/(tabs)");
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.h1}>Welcome Back! 👋</Text>
      <Text style={styles.sub}>
        Sign in to continue matching with amazing people
      </Text>

      <Text style={styles.label}>Email</Text>
      <InputField
        icon="mail-outline"
        placeholder="andrea@lovifydate.com"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
      />

      <Text style={styles.label}>Password</Text>
      <InputField
        icon="lock-closed-outline"
        placeholder="Enter your password"
        secureTextEntry={!showPassword}
        rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
        onRightIconPress={() => setShowPassword(!showPassword)}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.forgot}
        onPress={() => router.push("/forgot-password")}
      >
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <GradientButton onPress={handleSignIn} disabled={isLoading}>
        {isLoading ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.btnText}>Sign In</Text>
        )}
      </GradientButton>

      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>Or continue with</Text>
        <View style={styles.dividerLine} />
      </View>

      <View style={styles.socialRow}>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-google" size={20} color="#DB4437" />
          <Text style={styles.socialText}>Google</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.socialBtn}>
          <Ionicons name="logo-facebook" size={20} color="#1877F2" />
          <Text style={styles.socialText}>Facebook</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Need an account? </Text>
        <TouchableOpacity onPress={() => router.push("/register")}>
          <Text style={styles.footerLink}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  content: { padding: 24, paddingTop: 60 },
  h1: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 4,
  },
  sub: { fontSize: 14, color: COLORS.gray400, marginBottom: 32 },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.gray700,
    marginBottom: 6,
  },
  forgot: { alignSelf: "flex-end", marginBottom: 24 },
  forgotText: { fontSize: 14, fontWeight: "500", color: COLORS.primary },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: "600" },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 24,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.gray200 },
  dividerText: { fontSize: 12, color: COLORS.gray400 },
  socialRow: { flexDirection: "row", gap: 12, marginBottom: 32 },
  socialBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  socialText: { fontSize: 14, fontWeight: "500", color: COLORS.gray600 },
  footer: { flexDirection: "row", justifyContent: "center" },
  footerText: { fontSize: 14, color: COLORS.gray400 },
  footerLink: { fontSize: 14, fontWeight: "700", color: COLORS.primary },
});
