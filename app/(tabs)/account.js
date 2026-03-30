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

const USER_PROFILE = {
  name: "Andrea Ainsley",
  email: "andrea.ainsley@yourdomain.com",
  image:
    "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face",
  plan: "Lovify Premium",
};

const MENU_SECTIONS = [
  {
    items: [
      {
        icon: "person-outline",
        label: "Personal Info",
        route: "/personal-info",
      },
      {
        icon: "shield-checkmark-outline",
        label: "Account & Security",
        route: "/account-security",
      },
      {
        icon: "card-outline",
        label: "Payment Methods",
        route: "/payment-methods",
      },
      {
        icon: "link-outline",
        label: "Linked Accounts",
        route: "/linked-accounts",
      },
      {
        icon: "receipt-outline",
        label: "Billing & Subscriptions",
        route: "/billing",
      },
    ],
  },
  {
    items: [
      {
        icon: "color-palette-outline",
        label: "App Appearance",
        route: "/app-appearance",
      },
      { icon: "notifications-outline", label: "Notifications" },
      { icon: "lock-closed-outline", label: "Data & Privacy" },
    ],
  },
  {
    items: [
      {
        icon: "help-circle-outline",
        label: "Help & Support",
        route: "/help-support",
      },
      { icon: "information-circle-outline", label: "About" },
      { icon: "star-outline", label: "Rate the App" },
      { icon: "share-social-outline", label: "Share App" },
    ],
  },
  {
    items: [
      {
        icon: "log-out-outline",
        label: "Logout",
        color: "#F44336",
        route: "/logout",
      },
    ],
  },
];

export default function Account() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Account</Text>
      </View>

      {/* Profile Card */}
      <TouchableOpacity
        style={styles.profileCard}
        activeOpacity={0.85}
        onPress={() => router.push("/personal-info")}
      >
        <Image source={{ uri: USER_PROFILE.image }} style={styles.avatar} />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>{USER_PROFILE.name}</Text>
          <Text style={styles.profileEmail}>{USER_PROFILE.email}</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color={COLORS.gray400} />
      </TouchableOpacity>

      {/* Premium Banner */}
      <TouchableOpacity
        style={styles.premiumWrap}
        onPress={() => router.push("/upgrade-plan")}
        activeOpacity={0.85}
      >
        <LinearGradient
          colors={[COLORS.primary, COLORS.accent]}
          style={styles.premium}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <View style={styles.premiumLeft}>
            <Ionicons name="diamond" size={24} color={COLORS.white} />
            <View>
              <Text style={styles.premiumTitle}>{USER_PROFILE.plan}</Text>
              <Text style={styles.premiumSub}>
                Tap to manage your subscription
              </Text>
            </View>
          </View>
          <Ionicons
            name="chevron-forward"
            size={18}
            color="rgba(255,255,255,0.7)"
          />
        </LinearGradient>
      </TouchableOpacity>

      {/* Menu Sections */}
      {MENU_SECTIONS.map((section, si) => (
        <View key={si} style={styles.menuSection}>
          {section.items.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuItem}
              onPress={() => item.route && router.push(item.route)}
              activeOpacity={0.7}
            >
              <View style={styles.menuLeft}>
                <View
                  style={[
                    styles.menuIconWrap,
                    item.color && { backgroundColor: "rgba(244,67,54,0.08)" },
                  ]}
                >
                  <Ionicons
                    name={item.icon}
                    size={20}
                    color={item.color || COLORS.gray600}
                  />
                </View>
                <Text
                  style={[
                    styles.menuLabel,
                    item.color && { color: item.color },
                  ]}
                >
                  {item.label}
                </Text>
              </View>
              <Ionicons
                name="chevron-forward"
                size={16}
                color={COLORS.gray300}
              />
            </TouchableOpacity>
          ))}
        </View>
      ))}

      <Text style={styles.version}>Lovify v1.0.0</Text>
      <View style={{ height: 30 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.gray50 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.gray900 },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    marginHorizontal: 16,
    marginTop: 12,
    padding: 16,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 14 },
  profileInfo: { flex: 1 },
  profileName: { fontSize: 16, fontWeight: "600", color: COLORS.gray900 },
  profileEmail: { fontSize: 12, color: COLORS.gray400, marginTop: 2 },
  premiumWrap: { marginHorizontal: 16, marginTop: 12 },
  premium: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 14,
  },
  premiumLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  premiumTitle: { fontSize: 15, fontWeight: "600", color: COLORS.white },
  premiumSub: { fontSize: 11, color: "rgba(255,255,255,0.8)", marginTop: 1 },
  menuSection: {
    marginTop: 12,
    marginHorizontal: 16,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    overflow: "hidden",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray50,
  },
  menuLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  menuIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: COLORS.gray50,
    alignItems: "center",
    justifyContent: "center",
  },
  menuLabel: { fontSize: 15, color: COLORS.gray700 },
  version: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.gray400,
    marginTop: 20,
  },
});
