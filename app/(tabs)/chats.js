import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";
import { chats, users } from "../../constants/mockData";

export default function Chats() {
  const router = useRouter();

  const onlineUsers = users.filter((u) => u.online !== false).slice(0, 6);

  const renderChat = ({ item }) => (
    <TouchableOpacity
      style={styles.chatItem}
      onPress={() => router.push(`/chat/${item.id}`)}
      activeOpacity={0.7}
    >
      <View style={styles.avatarWrap}>
        <Image source={{ uri: item.image }} style={styles.avatar} />
        {item.online && <View style={styles.onlineDot} />}
      </View>
      <View style={styles.chatContent}>
        <View style={styles.chatTop}>
          <Text style={styles.chatName} numberOfLines={1}>
            {item.name}
          </Text>
          <Text style={styles.chatTime}>{item.time}</Text>
        </View>
        <View style={styles.chatBottom}>
          <Text
            style={[styles.chatMsg, item.unread > 0 && styles.chatMsgBold]}
            numberOfLines={1}
          >
            {item.lastMessage}
          </Text>
          {item.unread > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{item.unread}</Text>
            </View>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Messages</Text>
        <TouchableOpacity style={styles.headerBtn}>
          <Ionicons name="create-outline" size={20} color={COLORS.gray600} />
        </TouchableOpacity>
      </View>

      {/* Online users row */}
      <View style={styles.onlineSection}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.onlineRow}
        >
          {onlineUsers.map((u) => (
            <TouchableOpacity key={u.id} style={styles.onlineItem}>
              <View style={styles.onlineAvatarWrap}>
                <Image source={{ uri: u.image }} style={styles.onlineAvatar} />
                <View style={styles.onlineIndicator} />
              </View>
              <Text style={styles.onlineName} numberOfLines={1}>
                {u.name.split(" ")[0]}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Chat list */}
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderChat}
        contentContainerStyle={styles.chatList}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons
              name="chatbubble-outline"
              size={48}
              color={COLORS.gray300}
            />
            <Text style={styles.emptyText}>No messages yet</Text>
          </View>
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
  onlineSection: {
    backgroundColor: COLORS.white,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  onlineRow: { paddingHorizontal: 16, gap: 16 },
  onlineItem: { alignItems: "center", width: 60 },
  onlineAvatarWrap: { position: "relative" },
  onlineAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  onlineIndicator: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  onlineName: { fontSize: 11, color: COLORS.gray600, marginTop: 4 },
  chatList: { paddingHorizontal: 16 },
  chatItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  avatarWrap: { position: "relative", marginRight: 14 },
  avatar: { width: 52, height: 52, borderRadius: 26 },
  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#4CAF50",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  chatContent: { flex: 1 },
  chatTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  chatName: { fontSize: 15, fontWeight: "600", color: COLORS.gray900 },
  chatTime: { fontSize: 12, color: COLORS.gray400 },
  chatBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  chatMsg: { flex: 1, fontSize: 13, color: COLORS.gray400, marginRight: 8 },
  chatMsgBold: { color: COLORS.gray700, fontWeight: "500" },
  badge: {
    backgroundColor: COLORS.primary,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  badgeText: { fontSize: 11, fontWeight: "600", color: COLORS.white },
  empty: { alignItems: "center", marginTop: 80, gap: 8 },
  emptyText: { fontSize: 14, color: COLORS.gray400 },
});
