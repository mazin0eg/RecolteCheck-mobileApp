/**
 * app/(tabs)/recoltes.js — 収穋一覧
 * Harvest history with zen card styling.
 */

import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    View,
} from "react-native";
import EmptyState from "../../src/components/EmptyState";
import LoadingScreen from "../../src/components/LoadingScreen";
import { COLORS, SHADOWS, SIZES } from "../../src/constants/theme";
import { auth } from "../../src/services/firebase";
import { recupererToutesRecoltes } from "../../src/services/recolteService";

export default function RecoltesHistoryScreen() {
  const [recoltes, setRecoltes] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      chargerRecoltes();
    }, [])
  );

  async function chargerRecoltes() {
    try {
      setLoading(true);
      const user = auth.currentUser;
      if (user) {
        const liste = await recupererToutesRecoltes(user.uid);
        setRecoltes(liste);
      }
    } catch (error) {
      Alert.alert("Erreur", "Impossible de charger les récoltes.");
    } finally {
      setLoading(false);
    }
  }

  function formaterDate(dateISO) {
    if (!dateISO) return "Date inconnue";
    const date = new Date(dateISO);
    return date.toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  }

  function renderRecolte({ item }) {
    return (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View>
            <Text style={styles.cardDate}>{formaterDate(item.date)}</Text>
            <Text style={styles.cardZone}>{item.zone || "Zone non précisée"}</Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{item.poids} kg</Text>
          </View>
        </View>
      </View>
    );
  }

  if (loading) {
    return <LoadingScreen message="Chargement des récoltes..." />;
  }

  return (
    <View style={styles.container}>
      {recoltes.length === 0 ? (
        <EmptyState
          emoji="🍃"
          message="Aucune récolte enregistrée. Ajoutez-en depuis vos parcelles."
        />
      ) : (
        <FlatList
          data={recoltes}
          keyExtractor={(item) => item.id}
          renderItem={renderRecolte}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  list: {
    padding: SIZES.paddingLg,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl,
    marginBottom: SIZES.paddingMd,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardDate: {
    fontSize: SIZES.lg,
    fontWeight: "500",
    color: COLORS.text,
    letterSpacing: 0.2,
  },
  cardZone: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    marginTop: 3,
  },
  badge: {
    backgroundColor: COLORS.primaryMuted,
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: SIZES.radiusFull,
  },
  badgeText: {
    fontSize: SIZES.md,
    fontWeight: "700",
    color: COLORS.primaryDark,
    letterSpacing: 0.3,
  },
});
