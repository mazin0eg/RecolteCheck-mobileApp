/**
 * app/(auth)/login.js — ログイン
 * Zen-styled login screen with warm paper aesthetics.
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
import { connecterAgriculteur } from "../../src/services/authService";
import { estEmailValide, estMotDePasseValide } from "../../src/utils/validation";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [motDePasse, setMotDePasse] = useState("");
  const [loading, setLoading] = useState(false);
  const [erreurs, setErreurs] = useState({});

  function validerFormulaire() {
    const e = {};
    if (!estEmailValide(email)) e.email = "Veuillez entrer un email valide.";
    if (!estMotDePasseValide(motDePasse)) e.motDePasse = "Minimum 6 caractères requis.";
    setErreurs(e);
    return Object.keys(e).length === 0;
  }

  async function gererConnexion() {
    if (!validerFormulaire()) return;
    setLoading(true);
    try {
      await connecterAgriculteur(email.trim(), motDePasse);
    } catch (error) {
      let msg = "Une erreur est survenue.";
      if (error.code === "auth/user-not-found") msg = "Aucun compte trouvé avec cet email.";
      else if (error.code === "auth/wrong-password") msg = "Mot de passe incorrect.";
      else if (error.code === "auth/invalid-credential") msg = "Email ou mot de passe incorrect.";
      Alert.alert("❌ Connexion", msg);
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
        {/* Zen header */}
        <View style={styles.header}>
          <Text style={styles.kanji}>稲</Text>
          <Text style={styles.title}>RécolteCheck</Text>
          <View style={styles.divider} />
          <Text style={styles.subtitle}>
            Le suivi de vos récoltes, simplement
          </Text>
        </View>

        {/* Form card */}
        <View style={styles.card}>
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
            placeholder="Votre mot de passe"
            secureTextEntry
            error={erreurs.motDePasse}
          />

          <CustomButton
            title="Se connecter"
            onPress={gererConnexion}
            loading={loading}
            icon="🌿"
            style={styles.button}
          />
        </View>

        {/* Link to register */}
        <TouchableOpacity
          onPress={() => router.push("/(auth)/register")}
          style={styles.lien}
          activeOpacity={0.6}
        >
          <Text style={styles.lienTexte}>
            Pas encore de compte ?{" "}
            <Text style={styles.lienAccent}>Créer un compte</Text>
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
    marginBottom: SIZES.paddingXxl,
  },
  kanji: {
    fontSize: 56,
    color: COLORS.primaryLight,
    marginBottom: SIZES.paddingSm,
  },
  title: {
    fontSize: SIZES.hero,
    fontWeight: "300",
    color: COLORS.text,
    letterSpacing: 1.5,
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
