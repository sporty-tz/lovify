import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

export default function LovifyLogo({ size = "lg", white = false }) {
  const sizes = {
    sm: { icon: 20, text: 20, pad: 10 },
    md: { icon: 28, text: 26, pad: 14 },
    lg: { icon: 40, text: 34, pad: 18 },
    xl: { icon: 56, text: 44, pad: 22 },
  };
  const s = sizes[size] || sizes.lg;

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconBox,
          { padding: s.pad },
          white ? styles.iconWhite : styles.iconPink,
        ]}
      >
        <Ionicons
          name="heart"
          size={s.icon}
          color={white ? COLORS.primary : COLORS.white}
        />
      </View>
      <Text
        style={[
          styles.title,
          { fontSize: s.text },
          white && { color: COLORS.white },
        ]}
      >
        Lovify
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", gap: 12 },
  iconBox: {
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  iconPink: { backgroundColor: COLORS.primary },
  iconWhite: { backgroundColor: COLORS.white },
  title: { fontWeight: "800", color: COLORS.primary },
});
