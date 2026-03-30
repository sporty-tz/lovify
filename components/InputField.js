import React from "react";
import { View, TextInput, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";

export default function InputField({
  icon,
  placeholder,
  value,
  onChangeText,
  secureTextEntry,
  keyboardType,
  rightIcon,
  onRightIconPress,
}) {
  return (
    <View style={styles.container}>
      {icon && (
        <Ionicons
          name={icon}
          size={18}
          color={COLORS.gray400}
          style={styles.leftIcon}
        />
      )}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={COLORS.gray400}
        value={value}
        onChangeText={onChangeText}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        style={[
          styles.input,
          icon && { paddingLeft: 42 },
          rightIcon && { paddingRight: 42 },
        ]}
      />
      {rightIcon && (
        <Ionicons
          name={rightIcon}
          size={18}
          color={COLORS.gray400}
          style={styles.rightIcon}
          onPress={onRightIconPress}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { position: "relative", marginBottom: 14 },
  leftIcon: { position: "absolute", left: 14, top: 16, zIndex: 1 },
  rightIcon: { position: "absolute", right: 14, top: 16, zIndex: 1 },
  input: {
    backgroundColor: COLORS.gray50,
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    fontSize: 14,
    color: COLORS.gray800,
    borderWidth: 1,
    borderColor: COLORS.gray200,
  },
});
