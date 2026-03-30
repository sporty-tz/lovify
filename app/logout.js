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
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";
import { useAuth } from "../contexts/AuthContext";

export default function Logout() {
  const router = useRouter();
  const { signOut } = useAuth();
  const [isLoading, setIsLoading] = useState(false);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <View style={styles.iconWrap}>
          <Ionicons name="log-out-outline" size={48} color={COLORS.primary} />
        </View>
        <Text style={styles.title}>Log Out?</Text>
        <Text style={styles.subtitle}>
          Are you sure you want to log out of your account?
        </Text>

        <TouchableOpacity
          onPress={async () => {
            setIsLoading(true);
            const { error } = await signOut();
            setIsLoading(false);
            if (error) {
              Alert.alert("Error", error.message);
            } else {
              router.replace("/onboarding");
            }
          }}
          style={styles.logoutBtnWrap}
          disabled={isLoading}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.logoutBtn}
          >
            {isLoading ? (
              <ActivityIndicator color={COLORS.white} />
            ) : (
              <Text style={styles.logoutBtnText}>Yes, Log Out</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.cancelBtn}
        >
          <Text style={styles.cancelBtnText}>Cancel</Text>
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
    paddingHorizontal: 32,
  },
  iconWrap: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#FFE8EF",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.gray500,
    textAlign: "center",
    marginBottom: 32,
  },
  logoutBtnWrap: { width: "100%", marginBottom: 12 },
  logoutBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
  cancelBtn: {
    width: "100%",
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  cancelBtnText: { fontSize: 16, fontWeight: "500", color: COLORS.gray700 },
});
