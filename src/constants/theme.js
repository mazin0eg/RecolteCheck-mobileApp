/**
 * theme.js
 * --------
 * 和風テーマ — Japanese Zen / Chill aesthetic for RécolteCheck.
 * Inspired by wabi-sabi, earthy tones, soft bamboo greens,
 * warm paper whites, and the calm of a Japanese garden.
 */

export const COLORS = {
  // 🎋 Primary — Matcha green tones
  primary: "#5B7F5B",        // Deep matcha — main accent
  primaryLight: "#8FAE8B",   // Light matcha — hover / soft accent
  primaryDark: "#3D5A3D",    // Dark moss — pressed states
  primaryMuted: "#C8D8C4",   // Whisper green — subtle backgrounds

  // 🌸 Accent — Sakura / warm tones
  accent: "#C97B7B",         // Sakura pink — secondary actions
  accentLight: "#E8B4B4",    // Soft petal — highlights
  accentWarm: "#D4A574",     // Warm sand — gentle warm accent

  // 📜 Backgrounds — Washi paper tones
  background: "#F7F3EE",     // Warm paper white
  surface: "#FFFDF9",        // Pure washi — cards
  surfaceAlt: "#F0EBE3",     // Aged paper — alternate cards
  overlay: "rgba(59, 54, 46, 0.4)", // Soft dark overlay

  // ✍️ Text
  text: "#3B362E",           // Sumi ink — main text
  textSecondary: "#8A8278",  // Faded ink — secondary text
  textLight: "#F7F3EE",      // Light text on dark bg
  textAccent: "#5B7F5B",     // Green accent text

  // 🔴 Status
  error: "#B85C5C",          // Soft red — errors
  success: "#6B8F6B",        // Bamboo green — success
  warning: "#C9A96E",        // Gold — warnings

  // 〰️ Borders & dividers
  border: "#E5DFD6",         // Soft paper edge
  borderDark: "#D1C9BD",     // Darker edge
  divider: "#EDE8E1",        // Subtle divider

  // Legacy aliases for compatibility
  secondary: "#C97B7B",
  secondaryLight: "#E8B4B4",
};

export const SIZES = {
  // Typography — clean, generous spacing
  xs: 10,
  sm: 12,
  md: 14,
  lg: 16,
  xl: 18,
  xxl: 24,
  title: 28,
  hero: 36,

  // Spacing — breathing room (ma 間)
  paddingSm: 8,
  paddingMd: 14,
  paddingLg: 20,
  paddingXl: 24,
  paddingXxl: 32,

  // Border radius — soft and rounded
  radiusSm: 8,
  radiusMd: 14,
  radiusLg: 20,
  radiusXl: 28,
  radiusFull: 999,
};

// Shared shadow styles (soft, diffuse — like paper layering)
export const SHADOWS = {
  sm: {
    shadowColor: "#3B362E",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  md: {
    shadowColor: "#3B362E",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: "#3B362E",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 6,
  },
};

export default { COLORS, SIZES, SHADOWS };
