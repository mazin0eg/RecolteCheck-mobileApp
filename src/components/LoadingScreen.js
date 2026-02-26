/**
 * LoadingScreen.js — 読み込み中
 * Zen loading screen with a calming presence.
 */

import { ActivityIndicator, StyleSheet, Text, View } from "react-native";
import { COLORS, SIZES } from "../constants/theme";

export default function LoadingScreen({ message = "Chargement..." }) {
  return (
    <View style={styles.container}>
      <Text style={styles.zen}>🍃</Text>
      <ActivityIndicator size="large" color={COLORS.primary} style={styles.spinner} />
      <Text style={styles.text}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.background,
  },
  zen: {
    fontSize: 40,
    marginBottom: SIZES.paddingLg,
  },
  spinner: {
    marginBottom: SIZES.paddingMd,
  },
  text: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    letterSpacing: 0.5,
    fontStyle: "italic",
  },
});
