import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../../constants/theme";
import { aiCharacters } from "../../constants/mockData";

const { width } = Dimensions.get("window");

export default function CharacterProfile() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const character =
    aiCharacters.find((c) => c.id.toString() === id) || aiCharacters[0];

  return (
    <View style={styles.container}>
      {/* Header image */}
      <View style={styles.imageWrap}>
        <Image source={{ uri: character.image }} style={styles.heroImage} />
        <LinearGradient
          colors={["rgba(0,0,0,0.3)", "transparent"]}
          style={styles.topGradient}
        />
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.white} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreBtn}>
          <Ionicons name="ellipsis-vertical" size={20} color={COLORS.white} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Name row */}
        <View style={styles.nameRow}>
          <View>
            <View style={styles.nameInner}>
              <Text style={styles.name}>{character.name}</Text>
              {character.verified && (
                <Ionicons name="checkmark-circle" size={18} color="#42A5F5" />
              )}
            </View>
            <Text style={styles.meta}>
              {character.age} • {character.zodiac} • {character.occupation}
            </Text>
          </View>
          <TouchableOpacity
            style={styles.chatBtn}
            onPress={() => router.push(`/chat/${character.id}`)}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.accent]}
              style={styles.chatBtnInner}
            >
              <Ionicons name="chatbubble" size={18} color={COLORS.white} />
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* About */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About me</Text>
          <Text style={styles.bio}>{character.bio}</Text>
        </View>

        {/* Interests */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Interests</Text>
          <View style={styles.tags}>
            {character.interests.map((i) => (
              <View key={i} style={styles.tag}>
                <Text style={styles.tagText}>{i}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Photos */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Photos</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.photosRow}
          >
            {character.photos.map((p, i) => (
              <Image key={i} source={{ uri: p }} style={styles.photo} />
            ))}
          </ScrollView>
        </View>

        <View style={{ height: 32 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  imageWrap: { width, height: width * 1.1, position: "relative" },
  heroImage: { width: "100%", height: "100%", resizeMode: "cover" },
  topGradient: { position: "absolute", top: 0, left: 0, right: 0, height: 100 },
  backBtn: {
    position: "absolute",
    top: 48,
    left: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  moreBtn: {
    position: "absolute",
    top: 48,
    right: 16,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    marginTop: -24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: COLORS.white,
    paddingHorizontal: 20,
    paddingTop: 24,
  },
  nameRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  nameInner: { flexDirection: "row", alignItems: "center", gap: 6 },
  name: { fontSize: 24, fontWeight: "700", color: COLORS.gray900 },
  meta: { fontSize: 14, color: COLORS.gray500, marginTop: 4 },
  chatBtn: { marginTop: 4 },
  chatBtnInner: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  section: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginBottom: 10,
  },
  bio: { fontSize: 14, color: COLORS.gray600, lineHeight: 22 },
  tags: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
    borderWidth: 1,
    borderColor: COLORS.gray100,
  },
  tagText: { fontSize: 13, color: COLORS.gray700 },
  photosRow: { gap: 10 },
  photo: { width: 100, height: 100, borderRadius: 12 },
});
