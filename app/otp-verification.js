import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import GradientButton from "../components/GradientButton";

export default function OTPVerification() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (value.length > 1) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyPress = (index, key) => {
    if (key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.back} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={22} color={COLORS.gray700} />
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.h1}>Enter OTP Code 📱</Text>
        <Text style={styles.sub}>
          Check your inbox for a 6-digit code we sent to your email address.
        </Text>

        <View style={styles.otpRow}>
          {otp.map((digit, index) => (
            <TextInput
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              value={digit}
              onChangeText={(v) => handleChange(index, v)}
              onKeyPress={({ nativeEvent }) =>
                handleKeyPress(index, nativeEvent.key)
              }
              keyboardType="number-pad"
              maxLength={1}
              style={[styles.otpInput, digit ? styles.otpInputFilled : null]}
            />
          ))}
        </View>

        <GradientButton onPress={() => router.push("/reset-password")}>
          <Text style={styles.btnText}>Verify Code</Text>
        </GradientButton>

        <View style={styles.resendRow}>
          <Text style={styles.resendText}>Didn't receive the code? </Text>
          <TouchableOpacity>
            <Text style={styles.resendLink}>Resend</Text>
          </TouchableOpacity>
        </View>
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
  otpRow: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "center",
    marginBottom: 32,
  },
  otpInput: {
    width: 48,
    height: 56,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    color: COLORS.gray800,
  },
  otpInputFilled: { borderColor: COLORS.primary, backgroundColor: "#FCE4EC" },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: "600" },
  resendRow: { flexDirection: "row", justifyContent: "center", marginTop: 24 },
  resendText: { fontSize: 14, color: COLORS.gray400 },
  resendLink: { fontSize: 14, fontWeight: "700", color: COLORS.primary },
});
