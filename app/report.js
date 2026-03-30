import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

const REASONS = [
  "Inappropriate content",
  "Fake profile / Scam",
  "Harassment or bullying",
  "Spam or advertising",
  "Underage user",
  "Other",
];

export default function Report() {
  const router = useRouter();
  const [selected, setSelected] = useState(null);
  const [details, setDetails] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.title}>Report User</Text>
        <View style={{ width: 30 }} />
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Ionicons
          name="flag"
          size={40}
          color={COLORS.primary}
          style={{ alignSelf: "center", marginBottom: 12 }}
        />
        <Text style={styles.heading}>Why are you reporting this user?</Text>
        <Text style={styles.sub}>
          Your report is anonymous. We'll review it within 24 hours.
        </Text>

        {REASONS.map((r) => (
          <TouchableOpacity
            key={r}
            style={[styles.reason, selected === r && styles.reasonActive]}
            onPress={() => setSelected(r)}
          >
            <View style={[styles.radio, selected === r && styles.radioActive]}>
              {selected === r && <View style={styles.radioDot} />}
            </View>
            <Text
              style={[
                styles.reasonText,
                selected === r && styles.reasonTextActive,
              ]}
            >
              {r}
            </Text>
          </TouchableOpacity>
        ))}

        {selected && (
          <View style={styles.detailsWrap}>
            <Text style={styles.detailsLabel}>
              Additional details (optional)
            </Text>
            <TextInput
              style={styles.detailsInput}
              placeholder="Provide more context..."
              placeholderTextColor={COLORS.gray400}
              value={details}
              onChangeText={setDetails}
              multiline
              textAlignVertical="top"
            />
          </View>
        )}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          onPress={() => {
            if (selected) router.back();
          }}
          activeOpacity={selected ? 0.85 : 1}
        >
          <LinearGradient
            colors={
              selected
                ? [COLORS.primary, COLORS.accent]
                : [COLORS.gray300, COLORS.gray300]
            }
            style={styles.submitBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.submitText}>Submit Report</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 48,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  backBtn: { padding: 4 },
  title: { fontSize: 18, fontWeight: "700", color: COLORS.gray900 },
  content: { padding: 20 },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.gray900,
    textAlign: "center",
    marginBottom: 6,
  },
  sub: {
    fontSize: 13,
    color: COLORS.gray400,
    textAlign: "center",
    marginBottom: 24,
    lineHeight: 18,
  },
  reason: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: COLORS.gray50,
    marginBottom: 8,
    gap: 12,
  },
  reasonActive: {
    backgroundColor: "rgba(233,30,99,0.06)",
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    alignItems: "center",
    justifyContent: "center",
  },
  radioActive: { borderColor: COLORS.primary },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  reasonText: { fontSize: 15, color: COLORS.gray700 },
  reasonTextActive: { color: COLORS.primary, fontWeight: "500" },
  detailsWrap: { marginTop: 16 },
  detailsLabel: {
    fontSize: 14,
    fontWeight: "500",
    color: COLORS.gray700,
    marginBottom: 8,
  },
  detailsInput: {
    height: 100,
    backgroundColor: COLORS.gray50,
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: COLORS.gray900,
  },
  footer: {
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
  },
  submitBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  submitText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
