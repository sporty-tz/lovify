import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  TextInput,
  StyleSheet,
  Dimensions,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import GradientButton from "../components/GradientButton";
import { useAuth } from "../contexts/AuthContext";
import { updateProfile, setUserInterests } from "../lib/database";

const { width } = Dimensions.get("window");
const INTERESTS = [
  "Travel ✈️",
  "Music 🎵",
  "Art 🎨",
  "Sports ⚽",
  "Food 🍕",
  "Movies 🎬",
  "Reading 📚",
  "Gaming 🎮",
  "Fitness 💪",
  "Photography 📷",
  "Dancing 💃",
  "Cooking 🍳",
];

export default function ProfileSetup() {
  const router = useRouter();
  const { user } = useAuth();
  const [selectedInterests, setSelectedInterests] = useState([]);
  const [bio, setBio] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const toggleInterest = (interest) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest],
    );
  };

  const handleContinue = async () => {
    if (!user) return router.push("/login");

    setIsSaving(true);
    try {
      // Save bio to profile
      if (bio.trim()) {
        await updateProfile(user.id, { bio: bio.trim() });
      }

      // Save selected interests
      if (selectedInterests.length > 0) {
        await setUserInterests(user.id, selectedInterests);
      }

      router.push("/setup-complete");
    } catch (e) {
      Alert.alert("Error", "Failed to save profile. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.h1}>Let's Get Started! ✨</Text>
        <Text style={styles.sub}>Add your best photos to get more matches</Text>

        {/* Photo grid */}
        <View style={styles.photoGrid}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <TouchableOpacity
              key={i}
              style={[styles.photoBox, i === 0 && styles.photoBoxMain]}
            >
              <Ionicons
                name={i === 0 ? "camera" : "add"}
                size={i === 0 ? 24 : 20}
                color={i === 0 ? COLORS.primary : COLORS.gray400}
              />
              <Text
                style={[
                  styles.photoLabel,
                  i === 0 && { color: COLORS.primary, fontWeight: "500" },
                ]}
              >
                {i === 0 ? "Main Photo" : "Add"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Select Your Interests</Text>
        <View style={styles.interests}>
          {INTERESTS.map((interest) => (
            <TouchableOpacity
              key={interest}
              style={[
                styles.interestChip,
                selectedInterests.includes(interest) &&
                  styles.interestChipActive,
              ]}
              onPress={() => toggleInterest(interest)}
            >
              <Text
                style={[
                  styles.interestText,
                  selectedInterests.includes(interest) &&
                    styles.interestTextActive,
                ]}
              >
                {interest}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>About You</Text>
        <TextInput
          placeholder="Write a short bio about yourself..."
          placeholderTextColor={COLORS.gray400}
          multiline
          style={styles.bioInput}
          value={bio}
          onChangeText={setBio}
        />
      </ScrollView>

      <View style={styles.buttonWrap}>
        <GradientButton onPress={handleContinue} disabled={isSaving}>
          {isSaving ? (
            <ActivityIndicator color={COLORS.white} />
          ) : (
            <Text style={styles.btnText}>Continue</Text>
          )}
        </GradientButton>
      </View>
    </View>
  );
}

const photoSize = (width - 48 - 24) / 3;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  scroll: { padding: 24, paddingTop: 50 },
  h1: {
    fontSize: 24,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 4,
  },
  sub: { fontSize: 14, color: COLORS.gray400, marginBottom: 24 },
  photoGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginBottom: 28,
  },
  photoBox: {
    width: photoSize,
    height: photoSize * 1.3,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
  },
  photoBoxMain: { borderColor: COLORS.primary, backgroundColor: "#FCE4EC" },
  photoLabel: { fontSize: 10, color: COLORS.gray400 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 12,
  },
  interests: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 28,
  },
  interestChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.white,
  },
  interestChipActive: {
    borderColor: COLORS.primary,
    backgroundColor: "#FFE8EF",
  },
  interestText: { fontSize: 13, fontWeight: "500", color: COLORS.gray600 },
  interestTextActive: { color: COLORS.primary, fontWeight: "600" },
  bioInput: {
    backgroundColor: COLORS.gray50,
    borderRadius: 14,
    padding: 16,
    fontSize: 14,
    color: COLORS.gray800,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    height: 96,
    textAlignVertical: "top",
    marginBottom: 32,
  },
  buttonWrap: {
    paddingHorizontal: 24,
    paddingBottom: 32,
    backgroundColor: COLORS.white,
  },
  btnText: { color: COLORS.white, fontSize: 16, fontWeight: "600" },
});
