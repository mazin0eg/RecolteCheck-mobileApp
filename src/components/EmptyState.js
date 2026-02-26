/**
 * EmptyState.js — 空の状態
 * Zen empty state with haiku-like messaging.
 */

import { StyleSheet, Text, View } from "react-native";
import { COLORS, SIZES } from "../constants/theme";
import CustomButton from "./CustomButton";

export default function EmptyState({ message, actionLabel, onAction, emoji = "🍂" }) {
  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{emoji}</Text>
      <View style={styles.line} />
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction ? (
        <CustomButton
          title={actionLabel}
          onPress={onAction}
          style={styles.button}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: SIZES.paddingXxl,
  },
  emoji: {
    fontSize: 52,
    marginBottom: SIZES.paddingLg,
  },
  line: {
    width: 40,
    height: 2,
    backgroundColor: COLORS.primaryMuted,
    borderRadius: 1,
    marginBottom: SIZES.paddingLg,
  },
  message: {
    fontSize: SIZES.lg,
    color: COLORS.textSecondary,
    textAlign: "center",
    lineHeight: 24,
    marginBottom: SIZES.paddingXl,
    paddingHorizontal: SIZES.paddingLg,
  },
  button: {
    minWidth: 220,
  },
});
