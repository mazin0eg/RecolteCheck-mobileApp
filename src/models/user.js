/**
 * user.js
 * -------
 * Modèle de données pour un utilisateur (agriculteur).
 * Définit la structure attendue dans Firestore (collection "users").
 *
 * Schéma Firestore :
 * - uid        : string   (identifiant Firebase Auth)
 * - email      : string   (email de connexion)
 * - nom        : string   (nom complet)
 * - telephone  : string   (numéro de téléphone)
 * - adresse    : string   (adresse physique)
 * - creeLe     : string   (date ISO de création)
 * - modifieLe  : string   (date ISO de dernière modification)
 */

/**
 * Crée un objet utilisateur avec des valeurs par défaut.
 * @param {Object} data - Données partielles ou complètes
 * @returns {Object} Un objet utilisateur normalisé
 */
export function creerUtilisateur(data = {}) {
  return {
    uid: data.uid || "",
    email: data.email || "",
    nom: data.nom || "",
    telephone: data.telephone || "",
    adresse: data.adresse || "",
    creeLe: data.creeLe || new Date().toISOString(),
    modifieLe: data.modifieLe || new Date().toISOString(),
  };
}
