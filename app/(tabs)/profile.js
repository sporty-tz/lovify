import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../../constants/theme";

const PROFILE = {
  name: "Sarah Johnson",
  age: 26,
  location: "New York, NY",
  bio: "Adventure lover & coffee enthusiast",
  image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300",
  photos: [
    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200",
    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=200",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200",
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
  ],
  stats: { likes: 142, matches: 38, views: 520 },
};

const MENU = [
  { icon: "person-outline", label: "Edit Profile", route: "/profile-setup" },
  { icon: "settings-outline", label: "Settings" },
  { icon: "shield-checkmark-outline", label: "Privacy" },
  {
    icon: "diamond-outline",
    label: "Go Premium",
    route: "/premium",
    color: COLORS.primary,
  },
  { icon: "help-circle-outline", label: "Help & Support" },
  { icon: "log-out-outline", label: "Log Out", color: "#F44336" },
];

export default function Profile() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity style={styles.headerBtn}>
          <Ionicons name="settings-outline" size={20} color={COLORS.gray600} />
        </TouchableOpacity>
      </View>

      {/* Profile card */}
      <View style={styles.profileCard}>
        <View style={styles.avatarContainer}>
          <Image source={{ uri: PROFILE.image }} style={styles.avatar} />
          <TouchableOpacity style={styles.editBadge}>
            <Ionicons name="camera" size={14} color={COLORS.white} />
          </TouchableOpacity>
        </View>
        <Text style={styles.name}>
          {PROFILE.name}, {PROFILE.age}
        </Text>
        <View style={styles.loc}>
          <Ionicons name="location-outline" size={14} color={COLORS.gray400} />
          <Text style={styles.locText}>{PROFILE.location}</Text>
        </View>
        <Text style={styles.bio}>{PROFILE.bio}</Text>

        {/* Stats */}
        <View style={styles.stats}>
          {[
            { val: PROFILE.stats.likes, lbl: "Likes" },
            { val: PROFILE.stats.matches, lbl: "Matches" },
            { val: PROFILE.stats.views, lbl: "Views" },
          ].map((s, i) => (
            <View
              key={s.lbl}
              style={[styles.statItem, i < 2 && styles.statBorder]}
            >
              <Text style={styles.statVal}>{s.val}</Text>
              <Text style={styles.statLbl}>{s.lbl}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Photos */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>My Photos</Text>
          <TouchableOpacity>
            <Text style={styles.seeAll}>See All</Text>
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.photosRow}
        >
          {PROFILE.photos.map((p, i) => (
            <Image key={i} source={{ uri: p }} style={styles.photo} />
          ))}
          <TouchableOpacity style={styles.addPhoto}>
            <Ionicons name="add" size={28} color={COLORS.primary} />
          </TouchableOpacity>
        </ScrollView>
      </View>

      {/* Premium banner */}
      <TouchableOpacity
        style={styles.premiumWrap}
        onPress={() => router.push("/premium")}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={[COLORS.primary, COLORS.accent]}
          style={styles.premium}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View>
            <Text style={styles.premiumTitle}>Upgrade to Premium</Text>
            <Text style={styles.premiumText}>
              Unlock unlimited likes & more
            </Text>
          </View>
          <Ionicons name="arrow-forward" size={22} color={COLORS.white} />
        </LinearGradient>
      </TouchableOpacity>

      {/* Menu */}
      <View style={styles.menu}>
        {MENU.map((item) => (
          <TouchableOpacity
            key={item.label}
            style={styles.menuItem}
            onPress={() => item.route && router.push(item.route)}
          >
            <View style={styles.menuLeft}>
              <Ionicons
                name={item.icon}
                size={22}
                color={item.color || COLORS.gray600}
              />
              <Text
                style={[styles.menuLabel, item.color && { color: item.color }]}
              >
                {item.label}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color={COLORS.gray300} />
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 32 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.gray50 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
    backgroundColor: COLORS.white,
  },
  title: { fontSize: 18, fontWeight: "700", color: COLORS.gray900 },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
    alignItems: "center",
    justifyContent: "center",
  },
  profileCard: {
    alignItems: "center",
    backgroundColor: COLORS.white,
    paddingVertical: 24,
    paddingHorizontal: 20,
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 3,
  },
  avatarContainer: { position: "relative", marginBottom: 14 },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: COLORS.primary,
  },
  editBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.gray900,
    marginBottom: 4,
  },
  loc: { flexDirection: "row", alignItems: "center", gap: 4, marginBottom: 8 },
  locText: { fontSize: 13, color: COLORS.gray400 },
  bio: {
    fontSize: 14,
    color: COLORS.gray500,
    textAlign: "center",
    marginBottom: 18,
  },
  stats: { flexDirection: "row", width: "100%" },
  statItem: { flex: 1, alignItems: "center" },
  statBorder: { borderRightWidth: 1, borderRightColor: COLORS.gray100 },
  statVal: { fontSize: 20, fontWeight: "700", color: COLORS.gray900 },
  statLbl: { fontSize: 12, color: COLORS.gray400, marginTop: 2 },
  section: { marginTop: 16, paddingHorizontal: 16 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 16, fontWeight: "600", color: COLORS.gray900 },
  seeAll: { fontSize: 13, color: COLORS.primary, fontWeight: "500" },
  photosRow: { gap: 10 },
  photo: { width: 80, height: 80, borderRadius: 12 },
  addPhoto: {
    width: 80,
    height: 80,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: COLORS.primary,
    borderStyle: "dashed",
    alignItems: "center",
    justifyContent: "center",
  },
  premiumWrap: { marginHorizontal: 16, marginTop: 16 },
  premium: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 18,
    borderRadius: 16,
  },
  premiumTitle: { fontSize: 16, fontWeight: "700", color: COLORS.white },
  premiumText: { fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 2 },
  menu: {
    marginTop: 16,
    marginHorizontal: 16,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray50,
  },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuLabel: { fontSize: 15, color: COLORS.gray700 },
});
