import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

const { width, height } = Dimensions.get("window");

export default function VideoCall() {
  const router = useRouter();
  const [muted, setMuted] = useState(false);
  const [videoOff, setVideoOff] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setElapsed((p) => p + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <View style={styles.container}>
      {/* Remote video (placeholder) */}
      <Image
        source={{
          uri: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600",
        }}
        style={styles.remoteVideo}
      />

      {/* Top info */}
      <View style={styles.topOverlay}>
        <Text style={styles.callerName}>Emma Wilson</Text>
        <Text style={styles.callTime}>{formatTime(elapsed)}</Text>
      </View>

      {/* Self view */}
      <View style={styles.selfView}>
        {videoOff ? (
          <View style={styles.selfOff}>
            <Ionicons name="videocam-off" size={24} color={COLORS.gray400} />
          </View>
        ) : (
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200",
            }}
            style={styles.selfImage}
          />
        )}
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.ctrlBtn, muted && styles.ctrlBtnActive]}
          onPress={() => setMuted(!muted)}
        >
          <Ionicons
            name={muted ? "mic-off" : "mic"}
            size={24}
            color={COLORS.white}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.ctrlBtn, videoOff && styles.ctrlBtnActive]}
          onPress={() => setVideoOff(!videoOff)}
        >
          <Ionicons
            name={videoOff ? "videocam-off" : "videocam"}
            size={24}
            color={COLORS.white}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.ctrlBtn}>
          <Ionicons
            name="camera-reverse-outline"
            size={24}
            color={COLORS.white}
          />
        </TouchableOpacity>

        <TouchableOpacity style={styles.endBtn} onPress={() => router.back()}>
          <Ionicons
            name="call"
            size={28}
            color={COLORS.white}
            style={{ transform: [{ rotate: "135deg" }] }}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  remoteVideo: { width, height, resizeMode: "cover" },
  topOverlay: {
    position: "absolute",
    top: 56,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  callerName: {
    fontSize: 20,
    fontWeight: "600",
    color: COLORS.white,
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowRadius: 8,
  },
  callTime: { fontSize: 14, color: "rgba(255,255,255,0.8)", marginTop: 4 },
  selfView: {
    position: "absolute",
    top: 110,
    right: 16,
    width: 110,
    height: 150,
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: COLORS.white,
  },
  selfImage: { width: "100%", height: "100%", resizeMode: "cover" },
  selfOff: {
    width: "100%",
    height: "100%",
    backgroundColor: COLORS.gray800,
    alignItems: "center",
    justifyContent: "center",
  },
  controls: {
    position: "absolute",
    bottom: 50,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 18,
    paddingHorizontal: 40,
  },
  ctrlBtn: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "rgba(255,255,255,0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  ctrlBtnActive: { backgroundColor: "rgba(255,255,255,0.4)" },
  endBtn: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#F44336",
    alignItems: "center",
    justifyContent: "center",
  },
});
