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
import { COLORS } from "../constants/theme";

const CATEGORIES = [
  "General",
  "Account",
  "Payment",
  "AI Characters",
  "Privacy",
];

const FAQ_DATA = [
  {
    cat: "General",
    q: "What is Lovify?",
    a: "Lovify is an AI companion app that lets you create and chat with personalized AI characters.",
  },
  {
    cat: "General",
    q: "Is Lovify free to use?",
    a: "Yes! You can use the basic features for free. Premium plans unlock additional features like unlimited characters and voice messages.",
  },
  {
    cat: "Account",
    q: "How do I change my password?",
    a: "Go to Account > Account & Security > Change Password to update your password.",
  },
  {
    cat: "Account",
    q: "Can I delete my account?",
    a: "Yes, go to Account > Account & Security > Delete Account. This action is permanent and cannot be undone.",
  },
  {
    cat: "Payment",
    q: "What payment methods are accepted?",
    a: "We accept PayPal, Google Pay, Apple Pay, Visa, and Mastercard.",
  },
  {
    cat: "Payment",
    q: "How do I cancel my subscription?",
    a: "Go to Account > Billing & Subscriptions > Cancel Subscription.",
  },
  {
    cat: "AI Characters",
    q: "How many AI characters can I create?",
    a: "Free users can create up to 3 characters. Premium users get unlimited characters.",
  },
  {
    cat: "AI Characters",
    q: "Can I customize my AI character's personality?",
    a: "Yes! You can set their interests, bio, zodiac sign, and more during character creation.",
  },
  {
    cat: "Privacy",
    q: "Is my data secure?",
    a: "Yes, we use industry-standard encryption. See our Privacy Policy for details.",
  },
  {
    cat: "Privacy",
    q: "Are my conversations private?",
    a: "Absolutely. Your conversations are private and encrypted end-to-end.",
  },
];

export default function FAQ() {
  const router = useRouter();
  const [activeCat, setActiveCat] = useState("General");
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState(null);

  const filtered = FAQ_DATA.filter(
    (f) =>
      f.cat === activeCat &&
      (search === "" || f.q.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>FAQ</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <Ionicons name="search" size={18} color={COLORS.gray400} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search FAQ…"
          placeholderTextColor={COLORS.gray400}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Category tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.tabs}
      >
        {CATEGORIES.map((c) => (
          <TouchableOpacity
            key={c}
            style={[styles.tab, activeCat === c && styles.tabActive]}
            onPress={() => {
              setActiveCat(c);
              setExpanded(null);
            }}
          >
            <Text
              style={[styles.tabText, activeCat === c && styles.tabTextActive]}
            >
              {c}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* FAQ list */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
      >
        {filtered.map((f, i) => {
          const isOpen = expanded === i;
          return (
            <TouchableOpacity
              key={i}
              style={styles.faqCard}
              onPress={() => setExpanded(isOpen ? null : i)}
            >
              <View style={styles.faqRow}>
                <Text style={styles.faqQ}>{f.q}</Text>
                <Ionicons
                  name={isOpen ? "chevron-up" : "chevron-down"}
                  size={18}
                  color={COLORS.gray400}
                />
              </View>
              {isOpen && <Text style={styles.faqA}>{f.a}</Text>}
            </TouchableOpacity>
          );
        })}
        {filtered.length === 0 && (
          <Text style={styles.emptyText}>No results found</Text>
        )}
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
  searchWrap: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 14,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.gray50,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  searchInput: { flex: 1, marginLeft: 8, fontSize: 15, color: COLORS.gray900 },
  tabs: { paddingHorizontal: 16, gap: 8, marginBottom: 12 },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
  tabActive: { backgroundColor: "#FFE8EF", borderColor: COLORS.primary },
  tabText: { fontSize: 13, color: COLORS.gray600 },
  tabTextActive: { color: COLORS.primary, fontWeight: "600" },
  list: { paddingHorizontal: 16 },
  faqCard: {
    backgroundColor: COLORS.gray50,
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
  },
  faqRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 10,
  },
  faqQ: { flex: 1, fontSize: 15, fontWeight: "500", color: COLORS.gray900 },
  faqA: { fontSize: 14, color: COLORS.gray600, lineHeight: 22, marginTop: 10 },
  emptyText: {
    textAlign: "center",
    fontSize: 14,
    color: COLORS.gray400,
    marginTop: 40,
  },
});
