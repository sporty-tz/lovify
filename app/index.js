import React, { useEffect } from "react";
import { View, StyleSheet, Animated, Easing } from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";
import LovifyLogo from "../components/LovifyLogo";
import { useAuth } from "../contexts/AuthContext";

export default function SplashScreen() {
  const router = useRouter();
  const { user, loading } = useAuth();
  const spinValue = new Animated.Value(0);

  useEffect(() => {
    Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 1000,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    ).start();

    const timer = setTimeout(() => {
      if (!loading) {
        router.replace(user ? "/(tabs)" : "/onboarding");
      }
    }, 2500);
    return () => clearTimeout(timer);
  }, [loading, user]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.accent]}
      style={styles.container}
    >
      <LovifyLogo size="xl" white />
      <View style={styles.loaderWrap}>
        <Animated.View
          style={[styles.loader, { transform: [{ rotate: spin }] }]}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  loaderWrap: { position: "absolute", bottom: 60 },
  loader: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: COLORS.white,
    borderTopColor: "transparent",
  },
});
