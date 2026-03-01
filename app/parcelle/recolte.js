/**
 * app/parcelle/recolte.js — 収穋登録
 * Zen-styled harvest recording form.
 */

import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from "react-native";
import CustomButton from "../../src/components/CustomButton";
import CustomInput from "../../src/components/CustomInput";
import { COLORS, SHADOWS, SIZES } from "../../src/constants/theme";
import { auth } from "../../src/services/firebase";
import { enregistrerRecolte } from "../../src/services/recolteService";
import {
    estDateValide,
    estNombrePositif,
    estNonVide,
} from "../../src/utils/validation";

export default function RecolteFormScreen() {
  const { parcelleId, parcelleName } = useLocalSearchParams();
  const router = useRouter();
  const aujourdHui = new Date().toISOString().split("T")[0];

  const [date, setDate] = useState(aujourdHui);
  const [zone, setZone] = useState("");
  const [poids, setPoids] = useState("");
  const [loading, setLoading] = useState(false);
  const [erreurs, setErreurs] = useState({});

  function validerFormulaire() {
    const e = {};
    if (!estDateValide(date)) e.date = "Date invalide (AAAA-MM-JJ).";
    if (!estNonVide(zone)) e.zone = "Zone obligatoire.";
    if (!poids || !estNombrePositif(parseFloat(poids))) e.poids = "Poids invalide.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  async function gererEnregistrement() {
    if (!validerFormulaire()) return;
    setLoading(true);
    try {
      const user = auth.currentUser;
      await enregistrerRecolte(
        {
          parcelleId,
          date: new Date(date).toISOString(),
          zone: zone.trim(),
          poids: parseFloat(poids),
        },
        user.uid
      );
      Alert.alert("✅ Succès", "Récolte enregistrée.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (_) {
      Alert.alert("Erreur", "Impossible d'enregistrer.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen options={{ title: `Récolte — ${parcelleName || "Parcelle"}` }} />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>🌾 Nouvelle récolte</Text>
        <Text style={styles.subtitle}>
          Enregistrez la récolte pour cette parcelle.
        </Text>

        <View style={styles.card}>
          <CustomInput label="Date (AAAA-MM-JJ) *" value={date} onChangeText={setDate} placeholder="2026-03-03" error={erreurs.date} />
          <CustomInput label="Zone *" value={zone} onChangeText={setZone} placeholder="Zone Nord, Rang 1-5…" error={erreurs.zone} />
          <CustomInput label="Poids (kg) *" value={poids} onChangeText={setPoids} placeholder="150" keyboardType="decimal-pad" error={erreurs.poids} />
          <CustomButton title="Enregistrer" onPress={gererEnregistrement} loading={loading} icon="🌱" style={styles.button} />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  content: { padding: SIZES.paddingXl, paddingBottom: 40 },
  heading: {
    fontSize: SIZES.lg,
    fontWeight: "300",
    color: COLORS.text,
    letterSpacing: 0.8,
  },
  subtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    fontStyle: "italic",
    marginTop: 4,
    marginBottom: SIZES.paddingMd,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOWS.sm,
  },
  button: { marginTop: SIZES.paddingSm },
});
