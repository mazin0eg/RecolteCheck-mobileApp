/**
 * app/(auth)/register.js — 登録
 * Zen-styled registration screen. Clean, spacious form.
 */

import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import CustomButton from "../../src/components/CustomButton";
import CustomInput from "../../src/components/CustomInput";
import { COLORS, SIZES } from "../../src/constants/theme";
import { inscrireAgriculteur } from "../../src/services/authService";
import {
    estEmailValide,
    estMotDePasseValide,
    estNonVide,
} from "../../src/utils/validation";

export default function RegisterScreen() {
  const router = useRouter();
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [loading, setLoading] = useState(false);
  const [erreurs, setErreurs] = useState({});

  function validerFormulaire() {
    const e = {};
    if (!estNonVide(nom)) e.nom = "Le nom est obligatoire.";
    if (!estEmailValide(email)) e.email = "Email invalide.";
    if (!estMotDePasseValide(motDePasse)) e.motDePasse = "Minimum 6 caractères.";
    if (motDePasse !== confirmation) e.confirmation = "Les mots de passe ne correspondent pas.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  async function gererInscription() {
    if (!validerFormulaire()) return;
    setLoading(true);
    try {
      await inscrireAgriculteur(email.trim(), motDePasse, nom.trim());
    } catch (error) {
      let msg = "Une erreur est survenue.";
      if (error.code === "auth/email-already-in-use") msg = "Un compte existe déjà avec cet email.";
      else if (error.code === "auth/weak-password") msg = "Mot de passe trop faible.";
      Alert.alert("❌ Inscription", msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.kanji}>🌱</Text>
          <Text style={styles.title}>Bienvenue</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>
            Créez votre espace de suivi agricole
          </Text>
        </View>

        {/* Form card */}
        <View style={styles.card}>
          <CustomInput
            label="Nom complet"
            value={nom}
            onChangeText={setNom}
            placeholder="Jean Dupont"
            error={erreurs.nom}
          />
          <CustomInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="votre@email.com"
            keyboardType="email-address"
            error={erreurs.email}
          />
          <CustomInput
            label="Mot de passe"
            value={motDePasse}
            onChangeText={setMotDePasse}
            placeholder="Minimum 6 caractères"
            secureTextEntry
            error={erreurs.motDePasse}
          />
          <CustomInput
            label="Confirmer"
            value={confirmation}
            onChangeText={setConfirmation}
            placeholder="Répétez le mot de passe"
            secureTextEntry
            error={erreurs.confirmation}
          />

          <CustomButton
            title="Créer mon compte"
            onPress={gererInscription}
            loading={loading}
            icon="🌾"
            style={styles.button}
          />
        </View>

        {/* Back to login */}
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.lien}
          activeOpacity={0.6}
        >
          <Text style={styles.lienTexte}>
            Déjà un compte ?{" "}
            <Text style={styles.lienAccent}>Se connecter</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: SIZES.paddingXl,
    paddingBottom: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: SIZES.paddingXl,
  },
  kanji: {
    fontSize: 48,
    marginBottom: SIZES.paddingSm,
  },
  title: {
    fontSize: SIZES.title,
    fontWeight: "300",
    color: COLORS.text,
    letterSpacing: 1,
  },
  divider: {
    width: 32,
    height: 2,
    backgroundColor: COLORS.primaryMuted,
    borderRadius: 1,
    marginVertical: SIZES.paddingMd,
  },
  subtitle: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
    fontStyle: "italic",
    textAlign: "center",
  },
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: SIZES.radiusLg,
    padding: SIZES.paddingXl,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  button: {
    marginTop: SIZES.paddingSm,
  },
  lien: {
    marginTop: SIZES.paddingXl,
    alignItems: "center",
    paddingVertical: SIZES.paddingMd,
  },
  lienTexte: {
    fontSize: SIZES.md,
    color: COLORS.textSecondary,
  },
  lienAccent: {
    color: COLORS.primary,
    fontWeight: "600",
  },
});
