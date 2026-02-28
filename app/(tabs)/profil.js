/**
 * app/(tabs)/profil.js — プロフィール
 * Zen-styled profile screen with card sections.
 */

import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import {
    Alert,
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
    deconnecterAgriculteur,
    mettreAJourProfil,
    recupererProfil,
} from "../../src/services/authService";
import { auth } from "../../src/services/firebase";
import { estNonVide } from "../../src/utils/validation";

export default function ProfileScreen() {
  const [nom, setNom] = useState("");
  const [telephone, setTelephone] = useState("");
  const [adresse, setAdresse] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useFocusEffect(
    useCallback(() => {
      chargerProfil();
    }, [])
  );

  async function chargerProfil() {
    try {
      setLoading(true);
      const user = auth.currentUser;
      if (user) {
        const data = await recupererProfil(user.uid);
        if (data) {
          setNom(data.nom || "");
          setTelephone(data.telephone || "");
          setAdresse(data.adresse || "");
        }
      }
    } catch (error) {
      Alert.alert("Erreur", "Impossible de charger le profil.");
    } finally {
      setLoading(false);
    }
  }

  async function sauvegarderProfil() {
    if (!estNonVide(nom)) {
      Alert.alert("Erreur", "Le nom est obligatoire.");
      return;
    }
    setSaving(true);
    try {
      const user = auth.currentUser;
      await mettreAJourProfil(user.uid, {
        nom: nom.trim(),
        telephone: telephone.trim(),
        adresse: adresse.trim(),
      });
      Alert.alert("✅ Succès", "Profil mis à jour.");
    } catch (error) {
      Alert.alert("Erreur", "Impossible de sauvegarder.");
    } finally {
      setSaving(false);
    }
  }

  function confirmerDeconnexion() {
    Alert.alert(
      "Déconnexion",
      "Êtes-vous sûr de vouloir vous déconnecter ?",
      [
        { text: "Annuler", style: "cancel" },
        {
          text: "Déconnexion",
          style: "destructive",
          onPress: async () => {
            try {
              await deconnecterAgriculteur();
            } catch (_) {
              Alert.alert("Erreur", "Impossible de se déconnecter.");
            }
          },
        },
      ]
    );
  }

  if (loading) {
    return <LoadingScreen message="Chargement du profil..." />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Account info */}
      <View style={styles.emailBanner}>
        <Text style={styles.emailEmoji}>🌿</Text>
        <Text style={styles.emailText}>{auth.currentUser?.email}</Text>
      </View>

      {/* Profile card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informations personnelles</Text>
        <View style={styles.divider} />

        <CustomInput
          label="Nom complet"
          value={nom}
          onChangeText={setNom}
          placeholder="Votre nom"
        />
        <CustomInput
          label="Téléphone"
          value={telephone}
          onChangeText={setTelephone}
          placeholder="Numéro de téléphone"
          keyboardType="phone-pad"
        />
        <CustomInput
          label="Adresse"
          value={adresse}
          onChangeText={setAdresse}
          placeholder="Votre adresse"
          multiline
        />

        <CustomButton
          title="Sauvegarder"
          onPress={sauvegarderProfil}
          loading={saving}
          icon="💾"
          style={styles.saveButton}
        />
      </View>

      {/* Logout */}
      <View style={styles.logoutWrap}>
        <CustomButton
          title="Se déconnecter"
          onPress={confirmerDeconnexion}
          variant="outline"
          icon="🚪"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: SIZES.paddingXl,
    paddingBottom: 40,
  },
  emailBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: SIZES.paddingSm,
    backgroundColor: COLORS.surfaceAlt,
    paddingVertical: SIZES.paddingMd,
    paddingHorizontal: SIZES.paddingLg,
    borderRadius: SIZES.radiusMd,
    marginBottom: SIZES.paddingLg,
  },
  emailEmoji: {
    fontSize: 20,
  },
  emailText: {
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
    ...SHADOWS.sm,
  },
  sectionTitle: {
    fontSize: SIZES.lg,
    fontWeight: "300",
    color: COLORS.text,
    letterSpacing: 0.8,
    textTransform: "uppercase",
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.divider,
    marginVertical: SIZES.paddingMd,
  },
  saveButton: {
    marginTop: SIZES.paddingSm,
  },
  logoutWrap: {
    marginTop: SIZES.paddingXxl,
  },
});
