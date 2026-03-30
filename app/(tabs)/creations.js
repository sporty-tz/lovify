import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../../constants/theme";
import { aiCharacters } from "../../constants/mockData";

const { width } = Dimensions.get("window");
const CARD_W = (width - 48) / 2;

export default function MyCreations() {
  const router = useRouter();

  const handleDelete = (name) => {
    Alert.alert(
      "Delete AI Character",
      `Are you sure you want to delete ${name}?\nThis action cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        { text: "Yes, Delete", style: "destructive", onPress: () => {} },
      ],
    );
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() => router.push(`/character-profile/${item.id}`)}
      onLongPress={() => handleDelete(item.name)}
    >
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      {item.online && <View style={styles.onlineDot} />}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.6)"]}
        style={styles.cardGradient}
      />
      <View style={styles.cardInfo}>
        <Text style={styles.cardName} numberOfLines={1}>
          {item.name}, {item.age}
        </Text>
        <Text style={styles.cardOccupation} numberOfLines={1}>
          {item.occupation}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Creation</Text>
        <TouchableOpacity style={styles.headerBtn}>
          <Ionicons name="search-outline" size={20} color={COLORS.gray600} />
        </TouchableOpacity>
      </View>

      <FlatList
        data={aiCharacters}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        ListFooterComponent={
          <TouchableOpacity
            style={styles.createBtn}
            onPress={() => router.push("/create-character")}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.accent]}
              style={styles.createBtnInner}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Ionicons
                name="add-circle-outline"
                size={20}
                color={COLORS.white}
              />
              <Text style={styles.createBtnText}>Create New AI Character</Text>
            </LinearGradient>
          </TouchableOpacity>
        }
      />
    </View>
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
  grid: { padding: 16, paddingBottom: 24 },
  row: { justifyContent: "space-between", marginBottom: 12 },
  card: {
    width: CARD_W,
    height: CARD_W * 1.35,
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
  cardGradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
  },
  cardInfo: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 10 },
  cardName: { fontSize: 14, fontWeight: "600", color: COLORS.white },
  cardOccupation: {
    fontSize: 11,
    color: "rgba(255,255,255,0.7)",
    marginTop: 2,
  },
  createBtn: { marginHorizontal: 0, marginTop: 4, marginBottom: 16 },
  createBtnInner: {
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  createBtnText: { fontSize: 15, fontWeight: "600", color: COLORS.white },
});
