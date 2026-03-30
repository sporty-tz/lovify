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
import { COLORS } from "../constants/theme";

const METHODS = [
  {
    id: "1",
    type: "PayPal",
    icon: "logo-paypal",
    label: "PayPal",
    detail: "andrea@email.com",
    connected: true,
  },
  {
    id: "2",
    type: "Google Pay",
    icon: "logo-google",
    label: "Google Pay",
    detail: "Connected",
    connected: true,
  },
  {
    id: "3",
    type: "Apple Pay",
    icon: "logo-apple",
    label: "Apple Pay",
    detail: "Not connected",
    connected: false,
  },
  {
    id: "4",
    type: "Mastercard",
    icon: "card",
    label: "Mastercard",
    detail: "•••• •••• •••• 4679",
    connected: true,
  },
  {
    id: "5",
    type: "Visa",
    icon: "card-outline",
    label: "Visa",
    detail: "•••• •••• •••• 8912",
    connected: true,
  },
];

export default function PaymentMethods() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color={COLORS.gray900} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Payment Methods</Text>
        <View style={{ width: 24 }} />
      </View>

      <FlatList
        data={METHODS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardLeft}>
              <View
                style={[
                  styles.iconWrap,
                  item.connected && styles.iconWrapActive,
                ]}
              >
                <Ionicons
                  name={item.icon}
                  size={22}
                  color={item.connected ? COLORS.primary : COLORS.gray400}
                />
              </View>
              <View>
                <Text style={styles.methodName}>{item.label}</Text>
                <Text style={styles.methodDetail}>{item.detail}</Text>
              </View>
            </View>
            <View
              style={[
                styles.statusBadge,
                item.connected
                  ? styles.connectedBadge
                  : styles.disconnectedBadge,
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  item.connected
                    ? styles.connectedText
                    : styles.disconnectedText,
                ]}
              >
                {item.connected ? "Connected" : "Connect"}
              </Text>
            </View>
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.addBtn}
            onPress={() => router.push("/add-payment")}
          >
            <Ionicons
              name="add-circle-outline"
              size={22}
              color={COLORS.primary}
            />
            <Text style={styles.addBtnText}>Add New Payment Method</Text>
          </TouchableOpacity>
        }
      />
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
  statusBadge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 12 },
  connectedBadge: { backgroundColor: "#E8F5E9" },
  disconnectedBadge: { backgroundColor: COLORS.gray100 },
  statusText: { fontSize: 12, fontWeight: "500" },
  connectedText: { color: COLORS.green },
  disconnectedText: { color: COLORS.gray500 },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: COLORS.gray200,
    borderStyle: "dashed",
    borderRadius: 14,
  },
  addBtnText: { fontSize: 15, fontWeight: "500", color: COLORS.primary },
});
