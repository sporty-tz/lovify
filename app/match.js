import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

const { width } = Dimensions.get("window");

export default function Match() {
  const router = useRouter();
  const scale = useRef(new Animated.Value(0)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.sequence([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(scale, {
        toValue: 1,
        friction: 6,
        tension: 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <LinearGradient
      colors={[COLORS.primary, COLORS.accent]}
      style={styles.container}
    >
      {/* Confetti-like decorations */}
      <View style={styles.deco}>
        {Array.from({ length: 8 }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              {
                left: `${10 + Math.random() * 80}%`,
                top: `${5 + Math.random() * 30}%`,
                width: 6 + Math.random() * 8,
                height: 6 + Math.random() * 8,
                opacity: 0.3 + Math.random() * 0.3,
              },
            ]}
          />
        ))}
      </View>

      <Animated.View
        style={[styles.content, { opacity, transform: [{ scale }] }]}
      >
        {/* Heart icon */}
        <View style={styles.heartWrap}>
          <Ionicons name="heart" size={48} color={COLORS.white} />
        </View>

        <Text style={styles.title}>It's a Match!</Text>
        <Text style={styles.subtitle}>You and Emma both liked each other</Text>

        {/* Avatars */}
        <View style={styles.avatars}>
          <View style={styles.avatarWrap}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200",
              }}
              style={styles.avatar}
            />
          </View>
          <View style={[styles.avatarWrap, styles.avatarOverlap]}>
            <Image
              source={{
                uri: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200",
              }}
              style={styles.avatar}
            />
          </View>
        </View>

        {/* Buttons */}
        <TouchableOpacity
          style={styles.msgBtn}
          onPress={() => {
            router.back();
            router.push("/chat/1");
          }}
          activeOpacity={0.85}
        >
          <Text style={styles.msgBtnText}>Send a Message</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.keepBtn}
          onPress={() => router.back()}
          activeOpacity={0.85}
        >
          <Text style={styles.keepBtnText}>Keep Swiping</Text>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: "center", justifyContent: "center" },
  deco: { ...StyleSheet.absoluteFillObject },
  dot: {
    position: "absolute",
    borderRadius: 50,
    backgroundColor: COLORS.white,
  },
  content: { alignItems: "center", paddingHorizontal: 32 },
  heartWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: COLORS.white,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.85)",
    marginBottom: 32,
    textAlign: "center",
  },
  avatars: { flexDirection: "row", marginBottom: 40 },
  avatarWrap: {
    borderWidth: 4,
    borderColor: COLORS.white,
    borderRadius: 56,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  avatar: { width: 104, height: 104, borderRadius: 52 },
  avatarOverlap: { marginLeft: -24 },
  msgBtn: {
    width: width - 80,
    height: 52,
    borderRadius: 26,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  msgBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.primary },
  keepBtn: {
    width: width - 80,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.5)",
    alignItems: "center",
    justifyContent: "center",
  },
  keepBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
