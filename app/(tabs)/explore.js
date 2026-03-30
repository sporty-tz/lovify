import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";
import { exploreUsers } from "../../constants/mockData";

const { width } = Dimensions.get("window");
const CARD_WIDTH = (width - 48) / 2;

export default function Explore() {
  const [search, setSearch] = useState("");

  const filtered = search
    ? exploreUsers.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase()),
      )
    : exploreUsers;

  const renderUser = ({ item }) => (
    <TouchableOpacity style={styles.card} activeOpacity={0.85}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      {item.online && <View style={styles.onlineDot} />}
      <View style={styles.cardInfo}>
        <Text style={styles.cardName} numberOfLines={1}>
          {item.name}, {item.age}
        </Text>
        <View style={styles.cardLocation}>
          <Ionicons
            name="location-outline"
            size={10}
            color="rgba(255,255,255,0.7)"
          />
          <Text style={styles.cardDist}>{item.distance}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
      </View>

      {/* Search bar */}
      <View style={styles.searchWrap}>
        <View style={styles.searchBar}>
          <Ionicons name="search-outline" size={18} color={COLORS.gray400} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or interest..."
            placeholderTextColor={COLORS.gray400}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color={COLORS.gray400} />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Category pills */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.pills}
        contentContainerStyle={styles.pillsContent}
      >
        {["All", "Online", "New", "Nearby", "Popular"].map((cat, i) => (
          <TouchableOpacity
            key={cat}
            style={[styles.pill, i === 0 && styles.pillActive]}
          >
            <Text style={[styles.pillText, i === 0 && styles.pillTextActive]}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Grid */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderUser}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="search" size={40} color={COLORS.gray300} />
            <Text style={styles.emptyText}>No results found</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.gray50 },
  header: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 8,
    backgroundColor: COLORS.white,
  },
  title: { fontSize: 18, fontWeight: "700", color: COLORS.gray900 },
  searchWrap: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: COLORS.white,
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.gray50,
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.gray900, padding: 0 },
  pills: { backgroundColor: COLORS.white, paddingBottom: 12 },
  pillsContent: { paddingHorizontal: 16, gap: 8 },
  pill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
  },
  pillActive: { backgroundColor: COLORS.primary },
  pillText: { fontSize: 13, fontWeight: "500", color: COLORS.gray600 },
  pillTextActive: { color: COLORS.white },
  grid: { padding: 16, paddingTop: 8 },
  row: { justifyContent: "space-between", marginBottom: 12 },
  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 1.3,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: COLORS.gray200,
  },
  cardImage: { width: "100%", height: "100%", resizeMode: "cover" },
  onlineDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  cardInfo: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 10,
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  cardName: { fontSize: 14, fontWeight: "600", color: COLORS.white },
  cardLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    marginTop: 2,
  },
  cardDist: { fontSize: 11, color: "rgba(255,255,255,0.7)" },
  empty: { alignItems: "center", marginTop: 60, gap: 8 },
  emptyText: { fontSize: 14, color: COLORS.gray400 },
});
