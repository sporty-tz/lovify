import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

export default function PrivacyPolicy() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy Policy</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.updated}>Last updated: January 1, 2025</Text>

        <Text style={styles.sectionTitle}>1. Information We Collect</Text>
        <Text style={styles.body}>
          We collect information you provide directly, such as your name, email
          address, and profile information when you create an account. We also
          collect conversation data with AI characters to improve the
          experience.
        </Text>

        <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
        <Text style={styles.body}>
          We use your information to provide, maintain, and improve our
          services, personalize your experience with AI characters, process
          transactions, and send service-related communications.
        </Text>

        <Text style={styles.sectionTitle}>3. Data Security</Text>
        <Text style={styles.body}>
          We implement industry-standard security measures to protect your
          personal information. All conversations are encrypted end-to-end and
          we do not share your personal data with third parties.
        </Text>

        <Text style={styles.sectionTitle}>4. Your AI Conversations</Text>
        <Text style={styles.body}>
          Conversations with AI characters are private. We may use anonymized
          conversation data to improve our AI models, but your personal identity
          is never linked to this data.
        </Text>

        <Text style={styles.sectionTitle}>5. Data Retention</Text>
        <Text style={styles.body}>
          We retain your data for as long as your account is active. You can
          request deletion of your data at any time through the Account &
          Security settings.
        </Text>

        <Text style={styles.sectionTitle}>6. Your Rights</Text>
        <Text style={styles.body}>
          You have the right to access, correct, or delete your personal
          information. You can also opt out of marketing communications and
          request a copy of your data.
        </Text>

        <Text style={styles.sectionTitle}>7. Contact Us</Text>
        <Text style={styles.body}>
          If you have questions about this Privacy Policy, please contact us at
          privacy@lovify.com.
        </Text>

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
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  updated: { fontSize: 13, color: COLORS.gray500, marginBottom: 20 },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: COLORS.gray900,
    marginTop: 20,
    marginBottom: 8,
  },
  body: { fontSize: 14, color: COLORS.gray600, lineHeight: 22 },
});
