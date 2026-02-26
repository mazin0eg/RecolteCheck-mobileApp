/**
 * CustomInput.js — 和入力
 * Zen-styled input with warm paper background and subtle focus.
 * Clean, spacious, easy to read for all users.
 */

import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import { COLORS, SIZES } from "../constants/theme";

export default function CustomInput({
  label,
  value,
  onChangeText,
  placeholder = "",
  error = "",
  secureTextEntry = false,
  keyboardType = "default",
  multiline = false,
  style,
}) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.container, style]}>
      {label ? <Text style={styles.label}>{label}</Text> : null}
      <TextInput
        style={[
          styles.input,
          multiline && styles.multiline,
          focused && styles.inputFocused,
          error ? styles.inputError : null,
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.borderDark}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        multiline={multiline}
        autoCapitalize="none"
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: SIZES.paddingLg,
  },
  label: {
    fontSize: SIZES.sm,
    fontWeight: "600",
    color: COLORS.textSecondary,
    marginBottom: 6,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  input: {
    backgroundColor: COLORS.surfaceAlt,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: SIZES.radiusMd,
    paddingHorizontal: SIZES.paddingLg,
    paddingVertical: SIZES.paddingMd + 2,
    fontSize: SIZES.lg,
    color: COLORS.text,
    minHeight: 52,
  },
  multiline: {
    minHeight: 110,
    textAlignVertical: "top",
    paddingTop: SIZES.paddingMd,
  },
  inputFocused: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.surface,
  },
  inputError: {
    borderColor: COLORS.error,
    backgroundColor: "#FFF5F5",
  },
  errorText: {
    color: COLORS.error,
    fontSize: SIZES.sm,
    marginTop: 6,
    fontStyle: "italic",
  },
});
