/**
 * app/(tabs)/index.js — 田畑一覧
 * Parcelles list with zen card design, soft shadows, breathing room.
 */

import { Ionicons } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import EmptyState from "../../src/components/EmptyState";
import LoadingScreen from "../../src/components/LoadingScreen";
import { COLORS, SHADOWS, SIZES } from "../../src/constants/theme";
import { auth } from "../../src/services/firebase";
import { recupererParcelles } from "../../src/services/parcelleService";

export default function ParcellesListScreen() {
  const router = useRouter();
  const [parcelles, setParcelles] = useState([]);
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      chargerParcelles();
    }, [])
  );

  async function chargerParcelles() {
    try {
      setLoading(true);
      const user = auth.currentUser;
      if (user) {
        const liste = await recupererParcelles(user.uid);
        setParcelles(liste);
      }
    } catch (error) {
      Alert.alert("Erreur", "Impossible de charger les parcelles.");
    } finally {
      setLoading(false);
    }
  }

  function renderParcelle({ item }) {
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() =>
          router.push({
            pathname: "/parcelle/[id]",
            params: { id: item.id },
          })
        }
        activeOpacity={0.7}
      >
        <View style={styles.cardHeader}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardEmoji}>🌾</Text>
            <Text style={styles.cardTitle}>{item.nom}</Text>
          </View>
          <Ionicons name="chevron-forward" size={18} color={COLORS.primaryMuted} />
        </View>

        <View style={styles.divider} />

        <View style={styles.cardBody}>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Culture</Text>
            <Text style={styles.infoValue}>{item.culturePrincipale || "—"}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Surface</Text>
            <Text style={styles.infoValue}>{item.surface ? `${item.surface} ha` : "—"}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Période</Text>
            <Text style={styles.infoValue}>{item.periodeRecolte || "—"}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  }

  if (loading) {
    return <LoadingScreen message="Chargement des parcelles..." />;
  }

  return (
    <View style={styles.container}>
      {parcelles.length === 0 ? (
        <EmptyState
          emoji="🌱"
          message="Vous n'avez aucune parcelle. Ajoutez votre première parcelle pour commencer."
          actionLabel="Ajouter une parcelle"
          onAction={() => router.push("/parcelle/nouvelle")}
        />
      ) : (
        <FlatList
          data={parcelles}
          keyExtractor={(item) => item.id}
          renderItem={renderParcelle}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}

      {parcelles.length > 0 && (
        <TouchableOpacity
          style={styles.fab}
          onPress={() => router.push("/parcelle/nouvelle")}
          activeOpacity={0.8}
        >
          <Ionicons name="add" size={26} color={COLORS.textLight} />
        </TouchableOpacity>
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
    paddingBottom: 100,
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
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  cardTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: SIZES.paddingSm,
  },
  cardEmoji: {
    fontSize: 22,
  },
  cardTitle: {
    fontSize: SIZES.xl,
    fontWeight: "500",
    color: COLORS.text,
    letterSpacing: 0.3,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: SIZES.paddingMd,
  },
  cardBody: {
    gap: SIZES.paddingSm,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  infoLabel: {
    fontSize: SIZES.sm,
    color: COLORS.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.8,
    fontWeight: "600",
  },
  infoValue: {
    fontSize: SIZES.md,
    color: COLORS.text,
  },
  fab: {
    position: "absolute",
    right: SIZES.paddingXl,
    bottom: SIZES.paddingXl,
    width: 54,
    height: 54,
    borderRadius: SIZES.radiusXl,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
    ...SHADOWS.md,
  },
});
