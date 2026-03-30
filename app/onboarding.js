import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import GradientButton from "../components/GradientButton";

const { width } = Dimensions.get("window");

const slides = [
  {
    title: "Welcome to Lovify –",
    subtitle: "Where Love Meets AI",
    description:
      "Find your perfect match with our smart algorithm that understands what you truly want.",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?w=600&h=400&fit=crop",
  },
  {
    title: "Meet Your Match from a",
    subtitle: "World of Possibilities",
    description:
      "Connect with thousands of verified profiles near you and around the world.",
    image:
      "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?w=600&h=400&fit=crop",
  },
  {
    title: "Unlock Premium, Explore",
    subtitle: "More Benefits",
    description:
      "Get unlimited swipes, see who likes you, and boost your profile visibility.",
    image:
      "https://images.unsplash.com/photo-1543807535-eceef0bc6599?w=600&h=400&fit=crop",
  },
];

export default function Onboarding() {
  const [current, setCurrent] = useState(0);
  const router = useRouter();
  const slide = slides[current];

  const next = () => {
    if (current < slides.length - 1) setCurrent(current + 1);
    else router.replace("/register");
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.skip}
        onPress={() => router.replace("/login")}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Image source={{ uri: slide.image }} style={styles.image} />

        <Text style={styles.title}>{slide.title}</Text>
        <Text style={styles.subtitle}>{slide.subtitle}</Text>
        <Text style={styles.description}>{slide.description}</Text>

        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[styles.dot, i === current && styles.dotActive]}
            />
          ))}
        </View>
      </View>

      <View style={styles.buttonWrap}>
        <GradientButton onPress={next}>
          <Text style={styles.btnText}>
            {current === slides.length - 1 ? "Get Started" : "Next"}
          </Text>
          <Ionicons name="chevron-forward" size={20} color={COLORS.white} />
        </GradientButton>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  skip: { alignSelf: "flex-end", padding: 16 },
  skipText: { color: COLORS.gray400, fontSize: 14, fontWeight: "500" },
  content: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24,
  },
  image: {
    width: width - 48,
    height: (width - 48) * 0.75,
    borderRadius: 24,
    marginBottom: 32,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.gray900,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 22,
    fontWeight: "700",
    color: COLORS.primary,
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    color: COLORS.gray500,
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: 16,
  },
  dots: { flexDirection: "row", gap: 8, marginTop: 32 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.gray200,
  },
  dotActive: { width: 32, backgroundColor: COLORS.primary },
  buttonWrap: { paddingHorizontal: 24, paddingBottom: 32 },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: "600" },
});
