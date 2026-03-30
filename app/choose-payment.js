import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../constants/theme";

const METHODS = [
  { id: "1", icon: "logo-paypal", label: "PayPal", detail: "andrea@email.com" },
  { id: "2", icon: "logo-google", label: "Google Pay", detail: "Connected" },
  { id: "3", icon: "logo-apple", label: "Apple Pay", detail: "Connected" },
  { id: "4", icon: "card", label: "Mastercard", detail: "•••• 4679" },
  { id: "5", icon: "card-outline", label: "Visa", detail: "•••• 8912" },
];

export default function ChoosePayment() {
  const router = useRouter();
  const [selected, setSelected] = useState("1");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Choose Payment</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={METHODS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => {
          const active = selected === item.id;
          return (
            <TouchableOpacity
              style={[styles.card, active && styles.cardActive]}
              onPress={() => setSelected(item.id)}
            >
              <View style={styles.cardLeft}>
                <View
                  style={[styles.iconWrap, active && styles.iconWrapActive]}
                >
                  <Ionicons
                    name={item.icon}
                    size={22}
                    color={active ? COLORS.primary : COLORS.gray500}
                  />
                </View>
                <View>
                  <Text style={styles.methodName}>{item.label}</Text>
                  <Text style={styles.methodDetail}>{item.detail}</Text>
                </View>
              </View>
              <View style={[styles.radio, active && styles.radioActive]}>
                {active && <View style={styles.radioDot} />}
              </View>
            </TouchableOpacity>
          );
        }}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />

      <View style={styles.bottomBar}>
        <TouchableOpacity
          onPress={() => router.push("/review-summary")}
          style={{ flex: 1 }}
        >
          <LinearGradient
            colors={[COLORS.primary, COLORS.accent]}
            style={styles.confirmBtn}
          >
            <Text style={styles.confirmBtnText}>Continue</Text>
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
    paddingTop: 52,
    paddingBottom: 12,
  },
  headerTitle: { fontSize: 18, fontWeight: "600", color: COLORS.gray900 },
  list: { paddingHorizontal: 16, paddingTop: 8 },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    backgroundColor: COLORS.gray50,
  },
  cardActive: { borderColor: COLORS.primary, backgroundColor: "#FFF0F5" },
  cardLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: COLORS.gray100,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapActive: { backgroundColor: "#FFE8EF" },
  methodName: { fontSize: 15, fontWeight: "600", color: COLORS.gray900 },
  methodDetail: { fontSize: 12, color: COLORS.gray500, marginTop: 2 },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: COLORS.gray300,
    alignItems: "center",
    justifyContent: "center",
  },
  radioActive: { borderColor: COLORS.primary },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: COLORS.primary,
  },
  bottomBar: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    paddingBottom: 32,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
  },
  confirmBtn: {
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
  },
  confirmBtnText: { fontSize: 16, fontWeight: "600", color: COLORS.white },
});
