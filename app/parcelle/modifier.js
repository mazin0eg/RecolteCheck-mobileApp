/**
 * app/parcelle/modifier.js — 編集
 * Zen-styled edit parcelle form.
 */

import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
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
import LoadingScreen from "../../src/components/LoadingScreen";
import { COLORS, SHADOWS, SIZES } from "../../src/constants/theme";
import {
    mettreAJourParcelle,
    recupererParcelle,
} from "../../src/services/parcelleService";
import { estNombrePositif, estNonVide } from "../../src/utils/validation";

export default function ModifierParcelleScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [surface, setSurface] = useState("");
  const [culturePrincipale, setCulturePrincipale] = useState("");
  const [periodeRecolte, setPeriodeRecolte] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [erreurs, setErreurs] = useState({});

  useEffect(() => {
    (async () => {
      try {
        const p = await recupererParcelle(id);
        if (p) {
          setNom(p.nom || "");
          setSurface(p.surface ? String(p.surface) : "");
          setCulturePrincipale(p.culturePrincipale || "");
          setPeriodeRecolte(p.periodeRecolte || "");
          setDescription(p.description || "");
        }
      } catch (_) {
        Alert.alert("Erreur", "Impossible de charger la parcelle.");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  function validerFormulaire() {
    const e = {};
    if (!estNonVide(nom)) e.nom = "Nom obligatoire.";
    if (!surface || !estNombrePositif(parseFloat(surface))) e.surface = "Surface invalide.";
    if (!estNonVide(culturePrincipale)) e.culturePrincipale = "Culture obligatoire.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  async function gererModification() {
    if (!validerFormulaire()) return;
    setSaving(true);
    try {
      await mettreAJourParcelle(id, {
        nom: nom.trim(),
        surface: parseFloat(surface),
        culturePrincipale: culturePrincipale.trim(),
        periodeRecolte: periodeRecolte.trim(),
        description: description.trim(),
      });
      Alert.alert("✅ Succès", "Parcelle mise à jour.", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (_) {
      Alert.alert("Erreur", "Impossible de mettre à jour.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <LoadingScreen message="Chargement..." />;

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Stack.Screen options={{ title: "Modifier" }} />
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.heading}>✏️ Modifier la parcelle</Text>
        <View style={styles.card}>
          <CustomInput label="Nom *" value={nom} onChangeText={setNom} placeholder="Champ Nord" error={erreurs.nom} />
          <CustomInput label="Surface (ha) *" value={surface} onChangeText={setSurface} placeholder="2.5" keyboardType="decimal-pad" error={erreurs.surface} />
          <CustomInput label="Culture *" value={culturePrincipale} onChangeText={setCulturePrincipale} placeholder="Blé, Maïs…" error={erreurs.culturePrincipale} />
          <CustomInput label="Période de récolte" value={periodeRecolte} onChangeText={setPeriodeRecolte} placeholder="Juin — Août" />
          <CustomInput label="Description" value={description} onChangeText={setDescription} placeholder="Notes…" multiline />
          <CustomButton title="Sauvegarder" onPress={gererModification} loading={saving} icon="💾" style={styles.button} />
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
