/**
 * app/parcelle/_layout.js — レイアウト
 * Zen-styled stack for parcelle screens.
 * iOS-friendly back navigation with warm paper header.
 */

import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import { Platform, TouchableOpacity } from "react-native";
import { COLORS, SIZES } from "../../src/constants/theme";

export default function ParcelleLayout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: COLORS.background,
        },
        headerTintColor: COLORS.text,
        headerTitleStyle: {
          fontWeight: "300",
          fontSize: SIZES.xl,
          letterSpacing: 0.8,
          color: COLORS.text,
        },
        headerShadowVisible: false,
        headerBackTitleVisible: false,
        headerLeft: Platform.OS === "ios"
          ? () => (
              <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 8 }}>
                <Ionicons name="chevron-back" size={26} color={COLORS.primary} />
              </TouchableOpacity>
            )
          : undefined,
        animation: "slide_from_right",
      }}
    />
  );
}
