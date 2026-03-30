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

export default function TermsOfService() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Terms of Service</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Text style={styles.updated}>Last updated: January 1, 2025</Text>

        <Text style={styles.sectionTitle}>1. Acceptance of Terms</Text>
        <Text style={styles.body}>
          By accessing or using Lovify, you agree to be bound by these Terms of
          Service. If you do not agree to these terms, please do not use the
          app.
        </Text>

        <Text style={styles.sectionTitle}>2. Description of Service</Text>
        <Text style={styles.body}>
          Lovify is an AI companion application that allows users to create and
          interact with AI-generated characters. The service includes both free
          and premium features.
        </Text>

        <Text style={styles.sectionTitle}>3. User Accounts</Text>
        <Text style={styles.body}>
          You are responsible for maintaining the confidentiality of your
          account credentials. You must provide accurate information when
          creating an account and notify us immediately of any unauthorized use.
        </Text>

        <Text style={styles.sectionTitle}>4. Acceptable Use</Text>
        <Text style={styles.body}>
          You agree not to use the service for any unlawful purpose, to harass
          or harm others, to transmit malicious code, or to attempt to gain
          unauthorized access to our systems.
        </Text>

        <Text style={styles.sectionTitle}>5. Premium Subscriptions</Text>
        <Text style={styles.body}>
          Premium features are available through subscription plans.
          Subscriptions auto-renew unless cancelled before the renewal date.
          Refunds are handled according to the app store policies.
        </Text>

        <Text style={styles.sectionTitle}>6. Intellectual Property</Text>
        <Text style={styles.body}>
          All content, features, and functionality of Lovify are owned by us and
          are protected by intellectual property laws. AI characters you create
          remain associated with your account.
        </Text>

        <Text style={styles.sectionTitle}>7. Limitation of Liability</Text>
        <Text style={styles.body}>
          Lovify is provided "as is" without warranties. We are not liable for
          any indirect, incidental, or consequential damages arising from your
          use of the service.
        </Text>

        <Text style={styles.sectionTitle}>8. Changes to Terms</Text>
        <Text style={styles.body}>
          We reserve the right to modify these terms at any time. We will notify
          users of significant changes via the app or email.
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
