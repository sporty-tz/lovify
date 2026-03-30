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

export default function AddPayment() {
  const router = useRouter();
  const [cardNumber, setCardNumber] = useState("");
  const [holderName, setHolderName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Add New Card</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        {/* Card preview */}
        <LinearGradient
          colors={[COLORS.primary, "#FF6B9D"]}
          style={styles.cardPreview}
        >
          <Text style={styles.cardPreviewLabel}>Card Number</Text>
          <Text style={styles.cardPreviewNum}>
            {cardNumber || "•••• •••• •••• ••••"}
          </Text>
          <View style={styles.cardPreviewRow}>
            <View>
              <Text style={styles.cardPreviewLabel}>Card Holder</Text>
              <Text style={styles.cardPreviewValue}>
                {holderName || "YOUR NAME"}
              </Text>
            </View>
            <View>
              <Text style={styles.cardPreviewLabel}>Expiry</Text>
              <Text style={styles.cardPreviewValue}>{expiry || "MM/YY"}</Text>
            </View>
          </View>
        </LinearGradient>

        <Text style={styles.label}>Card Number</Text>
        <TextInput
          style={styles.input}
          value={cardNumber}
          onChangeText={setCardNumber}
          placeholder="1234 5678 9012 3456"
          placeholderTextColor={COLORS.gray400}
          keyboardType="numeric"
          maxLength={19}
        />

        <Text style={styles.label}>Card Holder Name</Text>
        <TextInput
          style={styles.input}
          value={holderName}
          onChangeText={setHolderName}
          placeholder="Enter card holder name"
          placeholderTextColor={COLORS.gray400}
        />

        <View style={styles.row}>
          <View style={styles.half}>
            <Text style={styles.label}>Expiry Date</Text>
            <TextInput
              style={styles.input}
              value={expiry}
              onChangeText={setExpiry}
              placeholder="MM/YY"
              placeholderTextColor={COLORS.gray400}
              keyboardType="numeric"
              maxLength={5}
            />
          </View>
          <View style={styles.half}>
            <Text style={styles.label}>CVV</Text>
            <TextInput
              style={styles.input}
              value={cvv}
              onChangeText={setCvv}
              placeholder="•••"
              placeholderTextColor={COLORS.gray400}
              keyboardType="numeric"
              maxLength={4}
              secureTextEntry
            />
          </View>
        </View>

        <TouchableOpacity
          onPress={() => router.back()}
          style={{ marginTop: 30 }}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.addBtn}
          >
            <Text style={styles.addBtnText}>Add Card</Text>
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
  cardPreview: { borderRadius: 16, padding: 20, marginVertical: 20 },
  cardPreviewLabel: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    marginBottom: 4,
  },
  cardPreviewNum: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.white,
    letterSpacing: 2,
    marginBottom: 20,
  },
  cardPreviewRow: { flexDirection: "row", justifyContent: "space-between" },
  cardPreviewValue: { fontSize: 14, fontWeight: "600", color: COLORS.white },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.gray900,
    marginTop: 16,
    marginBottom: 8,
  },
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
  row: { flexDirection: "row", gap: 12 },
  half: { flex: 1 },
  addBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  addBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
