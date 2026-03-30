import React, { useState, useCallback } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
  Animated,
  PanResponder,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { COLORS } from "../../constants/theme";
import { users } from "../../constants/mockData";

const { width, height } = Dimensions.get("window");
const SWIPE_THRESHOLD = 120;

function SwipeCard({ user, isTop, onSwipeOff }) {
  const [pan] = useState(new Animated.ValueXY());
  const [photoIndex, setPhotoIndex] = useState(0);

  const rotate = pan.x.interpolate({
    inputRange: [-width, 0, width],
    outputRange: ["-15deg", "0deg", "15deg"],
  });
  const likeOpacity = pan.x.interpolate({
    inputRange: [0, width / 4],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });
  const nopeOpacity = pan.x.interpolate({
    inputRange: [-width / 4, 0],
    outputRange: [1, 0],
    extrapolate: "clamp",
  });

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => isTop,
    onMoveShouldSetPanResponder: (_, g) =>
      isTop && (Math.abs(g.dx) > 5 || Math.abs(g.dy) > 5),
    onPanResponderMove: Animated.event([null, { dx: pan.x, dy: pan.y }], {
      useNativeDriver: false,
    }),
    onPanResponderRelease: (_, g) => {
      if (g.dx > SWIPE_THRESHOLD) {
        Animated.timing(pan, {
          toValue: { x: width + 100, y: g.dy },
          duration: 250,
          useNativeDriver: false,
        }).start(() => onSwipeOff("right"));
      } else if (g.dx < -SWIPE_THRESHOLD) {
        Animated.timing(pan, {
          toValue: { x: -width - 100, y: g.dy },
          duration: 250,
          useNativeDriver: false,
        }).start(() => onSwipeOff("left"));
      } else {
        Animated.spring(pan, {
          toValue: { x: 0, y: 0 },
          useNativeDriver: false,
        }).start();
      }
    },
  });

  if (!isTop) {
    return (
      <View style={[styles.card, styles.cardBehind]}>
        <Image source={{ uri: user.image }} style={styles.cardImage} />
      </View>
    );
  }

  return (
    <Animated.View
      {...panResponder.panHandlers}
      style={[
        styles.card,
        {
          transform: [{ translateX: pan.x }, { translateY: pan.y }, { rotate }],
        },
      ]}
    >
      <Image
        source={{ uri: user.photos?.[photoIndex] || user.image }}
        style={styles.cardImage}
      />

      {/* Photo dots */}
      {user.photos && user.photos.length > 1 && (
        <View style={styles.photoDots}>
          {user.photos.map((_, i) => (
            <View
              key={i}
              style={[
                styles.photoDot,
                i === photoIndex && styles.photoDotActive,
              ]}
            />
          ))}
        </View>
      )}

      {/* Photo nav zones */}
      {user.photos && user.photos.length > 1 && (
        <>
          <TouchableOpacity
            style={styles.photoNavLeft}
            onPress={() => setPhotoIndex(Math.max(0, photoIndex - 1))}
            activeOpacity={1}
          />
          <TouchableOpacity
            style={styles.photoNavRight}
            onPress={() =>
              setPhotoIndex(Math.min(user.photos.length - 1, photoIndex + 1))
            }
            activeOpacity={1}
          />
        </>
      )}

      {/* LIKE/NOPE overlays */}
      <Animated.View
        style={[styles.stamp, styles.stampLike, { opacity: likeOpacity }]}
      >
        <Text style={[styles.stampText, { color: "#4CAF50" }]}>LIKE</Text>
      </Animated.View>
      <Animated.View
        style={[styles.stamp, styles.stampNope, { opacity: nopeOpacity }]}
      >
        <Text style={[styles.stampText, { color: "#F44336" }]}>NOPE</Text>
      </Animated.View>

      {/* Gradient */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.7)"]}
        style={styles.gradient}
      />

      {/* User info */}
      <View style={styles.userInfo}>
        <View style={styles.nameRow}>
          <Text style={styles.userName}>
            {user.name}, {user.age}
          </Text>
          {user.verified && (
            <Ionicons name="checkmark-circle" size={20} color="#42A5F5" />
          )}
        </View>
        <View style={styles.location}>
          <Ionicons
            name="location-outline"
            size={14}
            color="rgba(255,255,255,0.8)"
          />
          <Text style={styles.locationText}>{user.distance}</Text>
        </View>
        <View style={styles.tags}>
          {user.interests?.slice(0, 3).map((interest) => (
            <View key={interest} style={styles.tag}>
              <Text style={styles.tagText}>{interest}</Text>
            </View>
          ))}
        </View>
      </View>
    </Animated.View>
  );
}

export default function Home() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSwipe = useCallback(
    (direction) => {
      if (direction === "right" && Math.random() > 0.5) {
        setTimeout(() => router.push("/match"), 300);
      }
      setCurrentIndex((prev) => prev + 1);
    },
    [router],
  );

  const remaining = users.slice(currentIndex);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>For You</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => router.push("/filter")}
          >
            <Ionicons name="options-outline" size={18} color={COLORS.gray600} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerBtn}>
            <Ionicons
              name="notifications-outline"
              size={18}
              color={COLORS.gray600}
            />
            <View style={styles.notifDot} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Cards */}
      <View style={styles.cardsContainer}>
        {remaining.length > 0 ? (
          remaining
            .slice(0, 2)
            .reverse()
            .map((user, index) => (
              <SwipeCard
                key={user.id}
                user={user}
                isTop={index === Math.min(remaining.length, 2) - 1}
                onSwipeOff={handleSwipe}
              />
            ))
        ) : (
          <View style={styles.empty}>
            <Ionicons name="heart" size={48} color={COLORS.gray300} />
            <Text style={styles.emptyTitle}>No more profiles nearby</Text>
            <Text style={styles.emptyText}>Check back later!</Text>
          </View>
        )}
      </View>

      {/* Action buttons */}
      {remaining.length > 0 && (
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => handleSwipe("left")}
          >
            <Ionicons name="close" size={26} color={COLORS.red} />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionBtnMain}
            onPress={() => handleSwipe("right")}
          >
            <LinearGradient
              colors={[COLORS.primary, COLORS.accent]}
              style={styles.actionBtnMainInner}
            >
              <Ionicons name="heart" size={28} color={COLORS.white} />
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="star" size={26} color={COLORS.star} />
          </TouchableOpacity>
        </View>
      )}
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
    paddingBottom: 8,
    backgroundColor: COLORS.white,
  },
  headerTitle: { fontSize: 18, fontWeight: "700", color: COLORS.primary },
  headerActions: { flexDirection: "row", gap: 10 },
  headerBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: COLORS.gray50,
    alignItems: "center",
    justifyContent: "center",
  },
  notifDot: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.primary,
  },
  cardsContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginHorizontal: 8,
  },
  card: {
    position: "absolute",
    width: width - 32,
    height: height * 0.58,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: COLORS.gray200,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 10,
  },
  cardBehind: { transform: [{ scale: 0.95 }, { translateY: -10 }] },
  cardImage: { width: "100%", height: "100%", resizeMode: "cover" },
  photoDots: {
    position: "absolute",
    top: 12,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 4,
    zIndex: 10,
  },
  photoDot: {
    width: 16,
    height: 4,
    borderRadius: 2,
    backgroundColor: "rgba(255,255,255,0.4)",
  },
  photoDotActive: { width: 24, backgroundColor: COLORS.white },
  photoNavLeft: {
    position: "absolute",
    left: 0,
    top: 0,
    width: "40%",
    height: "70%",
    zIndex: 5,
  },
  photoNavRight: {
    position: "absolute",
    right: 0,
    top: 0,
    width: "40%",
    height: "70%",
    zIndex: 5,
  },
  stamp: {
    position: "absolute",
    top: 40,
    zIndex: 20,
    borderWidth: 4,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  stampLike: {
    left: 24,
    borderColor: "#4CAF50",
    transform: [{ rotate: "-20deg" }],
  },
  stampNope: {
    right: 24,
    borderColor: "#F44336",
    transform: [{ rotate: "20deg" }],
  },
  stampText: { fontSize: 24, fontWeight: "800" },
  gradient: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "50%",
  },
  userInfo: { position: "absolute", bottom: 0, left: 0, right: 0, padding: 20 },
  nameRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
  },
  userName: { fontSize: 24, fontWeight: "700", color: COLORS.white },
  location: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginBottom: 12,
  },
  locationText: { fontSize: 14, color: "rgba(255,255,255,0.8)" },
  tags: { flexDirection: "row", gap: 8 },
  tag: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  tagText: { fontSize: 12, fontWeight: "500", color: COLORS.white },
  actions: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 20,
    paddingBottom: 12,
  },
  actionBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderWidth: 1,
    borderColor: COLORS.gray100,
  },
  actionBtnMain: {
    width: 64,
    height: 64,
    borderRadius: 32,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  actionBtnMainInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
  },
  empty: { alignItems: "center", gap: 8 },
  emptyTitle: { fontSize: 16, fontWeight: "500", color: COLORS.gray400 },
  emptyText: { fontSize: 14, color: COLORS.gray300 },
});
