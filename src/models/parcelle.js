/**
 * parcelle.js
 * -----------
 * Modèle de données pour une parcelle.
 * Définit la structure attendue dans Firestore (collection "parcelles").
 *
 * Schéma Firestore :
 * - uid                : string  (identifiant du propriétaire)
 * - nom                : string  (nom de la parcelle)
 * - surface            : number  (surface en hectares)
 * - culturePrincipale  : string  (type de culture)
 * - periodeRecolte     : string  (ex: "Juin - Août")
 * - description        : string  (description libre)
 * - creeLe             : string  (date ISO de création)
 * - modifieLe          : string  (date ISO de dernière modification)
 */

/**
 * Crée un objet parcelle avec des valeurs par défaut.
 * @param {Object} data - Données partielles ou complètes
 * @returns {Object} Un objet parcelle normalisé
 */
export function creerParcelle(data = {}) {
  return {
    uid: data.uid || "",
    nom: data.nom || "",
    surface: data.surface || 0,
    culturePrincipale: data.culturePrincipale || "",
    periodeRecolte: data.periodeRecolte || "",
    description: data.description || "",
    creeLe: data.creeLe || new Date().toISOString(),
    modifieLe: data.modifieLe || new Date().toISOString(),
  };
}
