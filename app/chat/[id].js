import React, { useState, useRef } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../../constants/theme";
import {
  aiCharacters,
  chats,
  messages as allMessages,
} from "../../constants/mockData";

const SUGGESTIONS = [
  "What are your hobbies?",
  "Tell me about yourself",
  "What's your favorite movie?",
  "Happy Friday! What are you up to?",
];

export default function ChatDetail() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const flatListRef = useRef(null);

  const character = aiCharacters.find((c) => c.id.toString() === id);
  const chat = chats.find((c) => c.id.toString() === id) || chats[0];
  const info = character || chat;
  const [messages, setMessages] = useState(allMessages);
  const [text, setText] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(true);

  const sendMessage = (msgText) => {
    const t = msgText || text.trim();
    if (!t) return;
    const newMsg = {
      id: Date.now(),
      text: t,
      sent: true,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };
    setMessages((prev) => [...prev, newMsg]);
    setText("");
    setShowSuggestions(false);
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
    // Simulate AI reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "That's a great question! I'd love to tell you more about that. 😊",
          sent: false,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      setTimeout(
        () => flatListRef.current?.scrollToEnd({ animated: true }),
        100,
      );
    }, 1500);
  };

  const renderMessage = ({ item }) => {
    const isSent = item.sent;
    return (
      <View style={[styles.msgRow, isSent && styles.msgRowSent]}>
        <View
          style={[
            styles.bubble,
            isSent ? styles.bubbleSent : styles.bubbleReceived,
          ]}
        >
          <Text style={[styles.msgText, isSent && styles.msgTextSent]}>
            {item.text}
          </Text>
          <Text style={[styles.msgTime, isSent && styles.msgTimeSent]}>
            {item.time}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={0}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.back}>
          <Ionicons name="arrow-back" size={22} color={COLORS.gray900} />
        </TouchableOpacity>
        <Image source={{ uri: info.image }} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <View style={styles.headerNameRow}>
            <Text style={styles.headerName}>{info.name}</Text>
            {info.verified && (
              <Ionicons name="checkmark-circle" size={14} color="#42A5F5" />
            )}
          </View>
          <Text
            style={[styles.headerStatus, info.online && { color: "#4CAF50" }]}
          >
            {info.online ? "Online" : "Offline"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.headerAction}
          onPress={() => router.push(`/progress/${id}`)}
        >
          <Ionicons name="heart-outline" size={22} color={COLORS.primary} />
        </TouchableOpacity>
        <TouchableOpacity style={styles.headerAction}>
          <Ionicons name="ellipsis-vertical" size={20} color={COLORS.gray600} />
        </TouchableOpacity>
      </View>

      {/* Suggestions */}
      {showSuggestions && (
        <View style={styles.suggestionsWrap}>
          <Text style={styles.suggestionsLabel}>Suggestions</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionsRow}
          >
            {SUGGESTIONS.map((s) => (
              <TouchableOpacity
                key={s}
                style={styles.suggestionChip}
                onPress={() => sendMessage(s)}
              >
                <Text style={styles.suggestionText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderMessage}
        contentContainerStyle={styles.msgList}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={() =>
          flatListRef.current?.scrollToEnd({ animated: false })
        }
      />

      {/* Input bar */}
      <View style={styles.inputBar}>
        <TouchableOpacity style={styles.attachBtn}>
          <Ionicons
            name="add-circle-outline"
            size={26}
            color={COLORS.gray400}
          />
        </TouchableOpacity>
        <View style={styles.inputWrap}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            placeholderTextColor={COLORS.gray400}
            value={text}
            onChangeText={setText}
            multiline
          />
          <TouchableOpacity>
            <Ionicons name="happy-outline" size={22} color={COLORS.gray400} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity style={styles.sendBtn} onPress={() => sendMessage()}>
          <Ionicons
            name="send"
            size={20}
            color={text.trim() ? COLORS.primary : COLORS.gray300}
          />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.gray50 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingTop: 48,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
    gap: 10,
  },
  back: { padding: 4 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  headerInfo: { flex: 1 },
  headerName: { fontSize: 16, fontWeight: "600", color: COLORS.gray900 },
  headerStatus: { fontSize: 12, color: "#4CAF50" },
  headerAction: { padding: 6 },
  headerNameRow: { flexDirection: "row", alignItems: "center", gap: 4 },
  suggestionsWrap: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.gray100,
  },
  suggestionsLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: COLORS.primary,
    marginBottom: 8,
  },
  suggestionsRow: { gap: 8 },
  suggestionChip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: "rgba(233,30,99,0.06)",
    borderWidth: 1,
    borderColor: "rgba(233,30,99,0.15)",
  },
  suggestionText: { fontSize: 13, color: COLORS.primary },
  msgList: { paddingHorizontal: 14, paddingVertical: 12 },
  msgRow: { flexDirection: "row", marginBottom: 10 },
  msgRowSent: { justifyContent: "flex-end" },
  bubble: {
    maxWidth: "78%",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
  },
  bubbleSent: { backgroundColor: COLORS.primary, borderBottomRightRadius: 4 },
  bubbleReceived: {
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 4,
    elevation: 1,
  },
  msgText: { fontSize: 15, color: COLORS.gray800, lineHeight: 20 },
  msgTextSent: { color: COLORS.white },
  msgTime: {
    fontSize: 10,
    color: COLORS.gray400,
    marginTop: 4,
    alignSelf: "flex-end",
  },
  msgTimeSent: { color: "rgba(255,255,255,0.7)" },
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingBottom: Platform.OS === "ios" ? 28 : 10,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: COLORS.gray100,
    gap: 6,
  },
  attachBtn: { paddingBottom: 4 },
  inputWrap: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    backgroundColor: COLORS.gray50,
    borderRadius: 22,
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 8,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.gray900,
    maxHeight: 100,
    padding: 0,
  },
  sendBtn: { paddingBottom: 4 },
});
