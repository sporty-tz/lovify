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
import { updateProfile } from "../lib/database";

export default function Register() {
  const router = useRouter();
  const { signUp } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [method, setMethod] = useState("email");
  const [agreed, setAgreed] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSignUp = async () => {
    if (!fullName.trim()) return Alert.alert("Error", "Please enter your name");
    if (method === "email" && !email.trim())
      return Alert.alert("Error", "Please enter your email");
    if (method === "phone" && !phone.trim())
      return Alert.alert("Error", "Please enter your phone number");
    if (!password || password.length < 6)
      return Alert.alert("Error", "Password must be at least 6 characters");
    if (!agreed)
      return Alert.alert("Error", "Please agree to the Terms & Conditions");

    setIsLoading(true);
    const contactEmail =
      method === "email"
        ? email.trim()
        : `${phone.replace(/\s/g, "")}@phone.lovify.app`;
    const { data, error } = await signUp(
      contactEmail,
      password,
      fullName.trim(),
    );

    if (!error && data?.user) {
      // Save phone number to profile if registered with phone
      if (phone.trim()) {
        await updateProfile(data.user.id, { phone: phone.trim() });
      }
    }
    setIsLoading(false);

    if (error) {
      Alert.alert("Sign Up Failed", error.message);
    } else {
      Alert.alert(
        "Check Your Email",
        "We sent you a confirmation link. Please verify your email, then sign in.",
        [{ text: "OK", onPress: () => router.push("/login") }],
      );
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.h1}>Join Lovify Today 💕</Text>
      <Text style={styles.sub}>
        Create your account and start meeting amazing people
      </Text>

      {/* Tab toggle */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, method === "email" && styles.tabActive]}
          onPress={() => setMethod("email")}
        >
          <Text
            style={[styles.tabText, method === "email" && styles.tabTextActive]}
          >
            Email
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, method === "phone" && styles.tabActive]}
          onPress={() => setMethod("phone")}
        >
          <Text
            style={[styles.tabText, method === "phone" && styles.tabTextActive]}
          >
            Phone
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.label}>Full Name</Text>
      <InputField
        icon="person-outline"
        placeholder="Enter your full name"
        value={fullName}
        onChangeText={setFullName}
      />

      {method === "email" ? (
        <>
          <Text style={styles.label}>Email</Text>
          <InputField
            icon="mail-outline"
            placeholder="andrea@lovifydate.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
          />
        </>
      ) : (
        <>
          <Text style={styles.label}>Phone Number</Text>
          <InputField
            icon="call-outline"
            placeholder="+255 7XX XXX XXX"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
          />
        </>
      )}

      <Text style={styles.label}>Password</Text>
      <InputField
        icon="lock-closed-outline"
        placeholder="Create a password"
        secureTextEntry={!showPassword}
        rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
        onRightIconPress={() => setShowPassword(!showPassword)}
        value={password}
        onChangeText={setPassword}
      />

      {/* Terms */}
      <TouchableOpacity
        style={styles.termsRow}
        onPress={() => setAgreed(!agreed)}
      >
        <View style={[styles.checkbox, agreed && styles.checkboxActive]}>
          {agreed && (
            <Ionicons name="checkmark" size={12} color={COLORS.white} />
          )}
        </View>
        <Text style={styles.termsText}>
          I agree to Lovify's{" "}
          <Text style={styles.link}>Terms & Conditions</Text> and{" "}
          <Text style={styles.link}>Privacy Policy</Text>
        </Text>
      </TouchableOpacity>

      <GradientButton
        onPress={handleSignUp}
        style={{ marginTop: 8 }}
        disabled={isLoading}
      >
        {isLoading ? (
          <ActivityIndicator color={COLORS.white} />
        ) : (
          <Text style={styles.btnText}>Sign Up</Text>
        )}
      </GradientButton>

      {/* Divider */}
      <View style={styles.divider}>
        <View style={styles.dividerLine} />
        <Text style={styles.dividerText}>Or sign up with</Text>
        <View style={styles.dividerLine} />
      </View>

      {/* Social */}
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
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.footerLink}>Sign In</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  contentContainer: { padding: 24, paddingTop: 50 },
  h1: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 4,
  },
  sub: { fontSize: 14, color: COLORS.gray400, marginBottom: 24 },
  tabs: {
    flexDirection: "row",
    backgroundColor: COLORS.gray100,
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 10, alignItems: "center" },
  tabActive: {
    backgroundColor: COLORS.white,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tabText: { fontSize: 14, fontWeight: "500", color: COLORS.gray400 },
  tabTextActive: { color: COLORS.primary },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.gray700,
    marginBottom: 6,
  },
  termsRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    marginBottom: 8,
    marginTop: 4,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    alignItems: "center",
    justifyContent: "center",
  },
  checkboxActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  termsText: { flex: 1, fontSize: 12, color: COLORS.gray400, lineHeight: 18 },
  link: { color: COLORS.primary, fontWeight: "500" },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: "600" },
  divider: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginVertical: 24,
  },
  dividerLine: { flex: 1, height: 1, backgroundColor: COLORS.gray200 },
  dividerText: { fontSize: 12, color: COLORS.gray400 },
  socialRow: { flexDirection: "row", gap: 12, marginBottom: 24 },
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
  footer: { flexDirection: "row", justifyContent: "center", paddingBottom: 16 },
  footerText: { fontSize: 14, color: COLORS.gray400 },
  footerLink: { fontSize: 14, fontWeight: "700", color: COLORS.primary },
});
