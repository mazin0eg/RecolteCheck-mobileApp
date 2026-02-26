/**
 * CustomButton.js — 和ボタン
 * Zen-styled button with soft rounded shape and gentle press feedback.
 * Variants: primary (matcha), secondary (sakura), danger (red), outline (ghost)
 */

import {
    ActivityIndicator,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { COLORS, SHADOWS, SIZES } from "../constants/theme";

export default function CustomButton({
  title,
  onPress,
  loading = false,
  variant = "primary",
  disabled = false,
  icon,
  style,
}) {
  const isDisabled = disabled || loading;
  const isOutline = variant === "outline";

  const bgColor =
    variant === "secondary" ? COLORS.accent
    : variant === "danger" ? COLORS.error
    : variant === "outline" ? "transparent"
    : COLORS.primary;

  const textColor = isOutline ? COLORS.primary : COLORS.textLight;

  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: bgColor },
        isOutline && styles.outline,
        isDisabled && styles.disabled,
        style,
      ]}
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.6}
    >
      {loading ? (
        <ActivityIndicator color={textColor} />
      ) : (
        <View style={styles.content}>
          {icon ? <Text style={styles.icon}>{icon}</Text> : null}
          <Text style={[styles.text, { color: textColor }]}>{title}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: SIZES.paddingMd + 2,
    paddingHorizontal: SIZES.paddingXl,
    borderRadius: SIZES.radiusLg,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 52,
    ...SHADOWS.sm,
  },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: COLORS.primary,
    shadowOpacity: 0,
    elevation: 0,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  icon: {
    fontSize: 18,
  },
  text: {
    fontSize: SIZES.lg,
    fontWeight: "600",
    letterSpacing: 0.3,
  },
  disabled: {
    opacity: 0.5,
  },
});
