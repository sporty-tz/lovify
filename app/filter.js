import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

const INTERESTS = [
  "Travel",
  "Music",
  "Fitness",
  "Photography",
  "Cooking",
  "Reading",
  "Art",
  "Gaming",
  "Movies",
  "Sports",
  "Dancing",
  "Yoga",
];

export default function Filter() {
  const router = useRouter();
  const [gender, setGender] = useState("Women");
  const [ageRange, setAgeRange] = useState([18, 35]);
  const [distance, setDistance] = useState(50);
  const [interests, setInterests] = useState(["Travel", "Music", "Fitness"]);

  const toggleInterest = (i) => {
    setInterests((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i],
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={22} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.title}>Filters</Text>
        <TouchableOpacity
          onPress={() => {
            setGender("Women");
            setAgeRange([18, 35]);
            setDistance(50);
            setInterests(["Travel", "Music", "Fitness"]);
          }}
        >
          <Text style={styles.reset}>Reset</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Gender */}
        <View style={styles.section}>
          <Text style={styles.label}>I'm interested in</Text>
          <View style={styles.genderRow}>
            {["Women", "Men", "Everyone"].map((g) => (
              <TouchableOpacity
                key={g}
                style={[
                  styles.genderBtn,
                  gender === g && styles.genderBtnActive,
                ]}
                onPress={() => setGender(g)}
              >
                <Text
                  style={[
                    styles.genderText,
                    gender === g && styles.genderTextActive,
                  ]}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Age range */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Age Range</Text>
            <Text style={styles.labelVal}>
              {ageRange[0]} - {ageRange[1]}
            </Text>
          </View>
          <View style={styles.sliderTrack}>
            <View
              style={[
                styles.sliderFill,
                {
                  left: `${((ageRange[0] - 18) / 47) * 100}%`,
                  right: `${100 - ((ageRange[1] - 18) / 47) * 100}%`,
                },
              ]}
            />
          </View>
          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLbl}>18</Text>
            <Text style={styles.sliderLbl}>65</Text>
          </View>
        </View>

        {/* Distance */}
        <View style={styles.section}>
          <View style={styles.labelRow}>
            <Text style={styles.label}>Distance</Text>
            <Text style={styles.labelVal}>{distance} km</Text>
          </View>
          <View style={styles.sliderTrack}>
            <View
              style={[
                styles.sliderFill,
                { left: 0, right: `${100 - (distance / 100) * 100}%` },
              ]}
            />
          </View>
          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLbl}>1 km</Text>
            <Text style={styles.sliderLbl}>100 km</Text>
          </View>
        </View>

        {/* Interests */}
        <View style={styles.section}>
          <Text style={styles.label}>Interests</Text>
          <View style={styles.interestsWrap}>
            {INTERESTS.map((i) => (
              <TouchableOpacity
                key={i}
                style={[
                  styles.chip,
                  interests.includes(i) && styles.chipActive,
                ]}
                onPress={() => toggleInterest(i)}
              >
                <Text
                  style={[
                    styles.chipText,
                    interests.includes(i) && styles.chipTextActive,
                  ]}
                >
                  {i}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Apply button */}
      <View style={styles.footer}>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.85}>
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.applyBtn}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.applyText}>Apply Filters</Text>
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
  reset: { fontSize: 14, fontWeight: "500", color: COLORS.primary },
  content: { padding: 20 },
  section: { marginBottom: 28 },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 12,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  labelVal: { fontSize: 14, fontWeight: "600", color: COLORS.primary },
  genderRow: { flexDirection: "row", gap: 10 },
  genderBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: COLORS.gray50,
    alignItems: "center",
  },
  genderBtnActive: { backgroundColor: COLORS.primary },
  genderText: { fontSize: 14, fontWeight: "500", color: COLORS.gray600 },
  genderTextActive: { color: COLORS.white },
  sliderTrack: {
    height: 4,
    backgroundColor: COLORS.gray100,
    borderRadius: 2,
    position: "relative",
  },
  sliderFill: {
    position: "absolute",
    top: 0,
    bottom: 0,
    backgroundColor: COLORS.primary,
    borderRadius: 2,
  },
  sliderLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  sliderLbl: { fontSize: 12, color: COLORS.gray400 },
  interestsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
  },
  chipActive: { backgroundColor: COLORS.primary },
  chipText: { fontSize: 13, fontWeight: "500", color: COLORS.gray600 },
  chipTextActive: { color: COLORS.white },
  footer: {
    padding: 16,
    paddingBottom: 28,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
  },
  applyBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  applyText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
