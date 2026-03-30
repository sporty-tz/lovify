import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

const { width } = Dimensions.get("window");
const GENDERS = ["Male", "Female", "Non-binary"];
const ZODIACS = [
  "♈ Aries",
  "♉ Taurus",
  "♊ Gemini",
  "♋ Cancer",
  "♌ Leo",
  "♍ Virgo",
  "♎ Libra",
  "♏ Scorpio",
  "♐ Sagittarius",
  "♑ Capricorn",
  "♒ Aquarius",
  "♓ Pisces",
];

export default function CreateCharacter() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [zodiac, setZodiac] = useState("");
  const [occupation, setOccupation] = useState("");
  const [aboutMe, setAboutMe] = useState("");
  const [interests, setInterests] = useState([]);
  const [language, setLanguage] = useState("English");

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Create AI Character</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Photo upload */}
        <TouchableOpacity style={styles.photoUpload}>
          <Ionicons name="camera-outline" size={32} color={COLORS.gray400} />
          <Text style={styles.photoLabel}>Upload Photo</Text>
        </TouchableOpacity>

        {/* Name */}
        <Text style={styles.label}>Name</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter character name"
          placeholderTextColor={COLORS.gray400}
          value={name}
          onChangeText={setName}
        />

        {/* Age */}
        <Text style={styles.label}>Age</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter age"
          placeholderTextColor={COLORS.gray400}
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        {/* Gender */}
        <Text style={styles.label}>Gender</Text>
        <View style={styles.optionsRow}>
          {GENDERS.map((g) => (
            <TouchableOpacity
              key={g}
              style={[
                styles.optionChip,
                gender === g && styles.optionChipActive,
              ]}
              onPress={() => setGender(g)}
            >
              <Text
                style={[
                  styles.optionText,
                  gender === g && styles.optionTextActive,
                ]}
              >
                {g}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Zodiac */}
        <Text style={styles.label}>Zodiac Sign</Text>
        <View style={styles.optionsRow}>
          {ZODIACS.map((z) => (
            <TouchableOpacity
              key={z}
              style={[
                styles.zodiacChip,
                zodiac === z && styles.optionChipActive,
              ]}
              onPress={() => setZodiac(z)}
            >
              <Text
                style={[
                  styles.optionText,
                  zodiac === z && styles.optionTextActive,
                ]}
              >
                {z}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Occupation */}
        <Text style={styles.label}>Occupation</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Fashion Model"
          placeholderTextColor={COLORS.gray400}
          value={occupation}
          onChangeText={setOccupation}
        />

        {/* About Me */}
        <Text style={styles.label}>About Me</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          placeholder="Write a short bio…"
          placeholderTextColor={COLORS.gray400}
          value={aboutMe}
          onChangeText={setAboutMe}
          multiline
          numberOfLines={4}
          textAlignVertical="top"
        />

        {/* Interests */}
        <View style={styles.labelRow}>
          <Text style={styles.label}>Interests</Text>
          <TouchableOpacity onPress={() => router.push("/add-interests")}>
            <Text style={styles.addText}>+ Add</Text>
          </TouchableOpacity>
        </View>
        {interests.length > 0 ? (
          <View style={styles.tagsWrap}>
            {interests.map((i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{i}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.hint}>Tap "+ Add" to select interests</Text>
        )}

        {/* Language */}
        <View style={styles.labelRow}>
          <Text style={styles.label}>Language</Text>
          <TouchableOpacity onPress={() => router.push("/select-language")}>
            <Text style={styles.addText}>{language} ›</Text>
          </TouchableOpacity>
        </View>

        {/* Voice */}
        <View style={styles.labelRow}>
          <Text style={styles.label}>Voice</Text>
          <TouchableOpacity onPress={() => router.push("/select-voice")}>
            <Text style={styles.addText}>Select ›</Text>
          </TouchableOpacity>
        </View>

        {/* Additional Photos */}
        <Text style={styles.label}>Additional Photos</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.photosRow}
        >
          <TouchableOpacity style={styles.addPhoto}>
            <Ionicons name="add" size={28} color={COLORS.gray400} />
          </TouchableOpacity>
        </ScrollView>

        {/* Create Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 24 }}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.createBtn}
          >
            <Text style={styles.createBtnText}>Create Character</Text>
          </LinearGradient>
        </TouchableOpacity>

        <View style={{ height: 40 }} />
      </ScrollView>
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
    paddingTop: 52,
    paddingBottom: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: COLORS.gray900 },
  scroll: { paddingHorizontal: 20 },
  photoUpload: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.gray50,
    borderWidth: 2,
    borderColor: COLORS.gray200,
    borderStyle: "dashed",
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 20,
  },
  photoLabel: { fontSize: 12, color: COLORS.gray400, marginTop: 4 },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.gray900,
    marginTop: 16,
    marginBottom: 8,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 16,
    marginBottom: 8,
  },
  addText: { fontSize: 14, color: COLORS.primary, fontWeight: "500" },
  input: {
    height: 48,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderRadius: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: COLORS.gray900,
    backgroundColor: COLORS.gray50,
  },
  textArea: { height: 100, paddingTop: 14 },
  optionsRow: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  optionChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
  },
  optionChipActive: { borderColor: COLORS.primary, backgroundColor: "#FFE8EF" },
  zodiacChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
    marginBottom: 4,
  },
  optionText: { fontSize: 13, color: COLORS.gray600 },
  optionTextActive: { color: COLORS.primary, fontWeight: "600" },
  tagsWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: "#FFE8EF",
  },
  tagText: { fontSize: 13, color: COLORS.primary },
  hint: { fontSize: 13, color: COLORS.gray400, fontStyle: "italic" },
  photosRow: { gap: 10 },
  addPhoto: {
    width: 80,
    height: 80,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.gray200,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.gray50,
  },
  createBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  createBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
