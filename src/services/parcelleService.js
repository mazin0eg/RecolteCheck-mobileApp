/**
 * parcelleService.js
 * ------------------
 * Service de gestion des parcelles.
 * CRUD complet pour les parcelles d'un agriculteur.
 * Chaque parcelle est liée à un agriculteur via son uid.
 */

import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDoc,
    getDocs,
    query,
    updateDoc,
    where
} from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION_NAME = "parcelles";

/**
 * Crée une nouvelle parcelle pour l'agriculteur.
 * @param {Object} parcelle - Données de la parcelle
 * @param {string} parcelle.nom - Nom de la parcelle
 * @param {number} parcelle.surface - Surface en hectares
 * @param {string} parcelle.culturePrincipale - Culture principale
 * @param {string} parcelle.periodeRecolte - Période de récolte (ex: "Juin - Août")
 * @param {string} parcelle.description - Description libre
 * @param {string} uid - Identifiant de l'agriculteur propriétaire
 * @returns {string} L'identifiant du document créé
 */
export async function creerParcelle(parcelle, uid) {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    ...parcelle,
    uid: uid,
    creeLe: new Date().toISOString(),
    modifieLe: new Date().toISOString(),
  });
  return docRef.id;
}

/**
 * Récupère toutes les parcelles d'un agriculteur.
 * @param {string} uid - Identifiant de l'agriculteur
 * @returns {Array} Liste des parcelles
 */
export async function recupererParcelles(uid) {
  const q = query(
    collection(db, COLLECTION_NAME),
    where("uid", "==", uid)
  );
  const snapshot = await getDocs(q);
  // Tri côté client par date de création décroissante
  return snapshot.docs
    .map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
    .sort((a, b) => (b.creeLe || "").localeCompare(a.creeLe || ""));
}

/**
 * Récupère une parcelle par son identifiant.
 * @param {string} parcelleId - Identifiant de la parcelle
 * @returns {Object|null} La parcelle ou null
 */
export async function recupererParcelle(parcelleId) {
  const docRef = doc(db, COLLECTION_NAME, parcelleId);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
}

/**
 * Met à jour une parcelle existante.
 * @param {string} parcelleId - Identifiant de la parcelle
 * @param {Object} donnees - Les champs à mettre à jour
 */
export async function mettreAJourParcelle(parcelleId, donnees) {
  const docRef = doc(db, COLLECTION_NAME, parcelleId);
  await updateDoc(docRef, {
    ...donnees,
    modifieLe: new Date().toISOString(),
  });
}

/**
 * Supprime une parcelle.
 * @param {string} parcelleId - Identifiant de la parcelle
 */
export async function supprimerParcelle(parcelleId) {
  const docRef = doc(db, COLLECTION_NAME, parcelleId);
  await deleteDoc(docRef);
}
