/**
 * recolte.js
 * ----------
 * Modèle de données pour une récolte.
 * Définit la structure attendue dans Firestore (collection "recoltes").
 *
 * Schéma Firestore :
 * - uid         : string  (identifiant de l'agriculteur)
 * - parcelleId  : string  (identifiant de la parcelle associée)
 * - date        : string  (date ISO de la récolte)
 * - zone        : string  (zone de la parcelle récoltée)
 * - poids       : number  (poids récolté en kg)
 * - creeLe      : string  (date ISO d'enregistrement)
 *
 * Relation : recolte.parcelleId → parcelles.id
 * Relation : recolte.uid → users.uid
 */

/**
 * Crée un objet récolte avec des valeurs par défaut.
 * @param {Object} data - Données partielles ou complètes
 * @returns {Object} Un objet récolte normalisé
 */
export function creerRecolte(data = {}) {
  return {
    uid: data.uid || "",
    parcelleId: data.parcelleId || "",
    date: data.date || new Date().toISOString(),
    zone: data.zone || "",
    poids: data.poids || 0,
    creeLe: data.creeLe || new Date().toISOString(),
  };
}
