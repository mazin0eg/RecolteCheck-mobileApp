/**
 * recolteService.js
 * -----------------
 * Service de gestion des récoltes.
 * Permet d'enregistrer, consulter et supprimer des récoltes liées à une parcelle.
 */

import {
    addDoc,
    collection,
    deleteDoc,
    doc,
    getDocs,
    query,
    where
} from "firebase/firestore";
import { db } from "./firebase";

const COLLECTION_NAME = "recoltes";

/**
 * Enregistre une nouvelle récolte pour une parcelle.
 * @param {Object} recolte - Données de la récolte
 * @param {string} recolte.parcelleId - Identifiant de la parcelle
 * @param {string} recolte.date - Date de la récolte (ISO string)
 * @param {string} recolte.zone - Zone de la parcelle récoltée
 * @param {number} recolte.poids - Poids récolté en kg
 * @param {string} uid - Identifiant de l'agriculteur
 * @returns {string} L'identifiant du document créé
 */
export async function enregistrerRecolte(recolte, uid) {
  const docRef = await addDoc(collection(db, COLLECTION_NAME), {
    ...recolte,
    uid: uid,
    creeLe: new Date().toISOString(),
  });
  return docRef.id;
}

/**
 * Récupère toutes les récoltes d'une parcelle donnée.
 * @param {string} parcelleId - Identifiant de la parcelle
 * @param {string} uid - Identifiant de l'agriculteur (requis par les règles Firestore)
 * @returns {Array} Liste des récoltes triées par date décroissante
 */
export async function recupererRecoltesParParcelle(parcelleId, uid) {
  const q = query(
    collection(db, COLLECTION_NAME),
    where("parcelleId", "==", parcelleId),
    where("uid", "==", uid)
  );
  const snapshot = await getDocs(q);
  // Tri côté client par date décroissante
  return snapshot.docs
    .map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

/**
 * Récupère toutes les récoltes d'un agriculteur.
 * @param {string} uid - Identifiant de l'agriculteur
 * @returns {Array} Liste de toutes les récoltes
 */
export async function recupererToutesRecoltes(uid) {
  const q = query(
    collection(db, COLLECTION_NAME),
    where("uid", "==", uid)
  );
  const snapshot = await getDocs(q);
  // Tri côté client par date décroissante
  return snapshot.docs
    .map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
    .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
}

/**
 * Supprime une récolte.
 * @param {string} recolteId - Identifiant de la récolte
 */
export async function supprimerRecolte(recolteId) {
  const docRef = doc(db, COLLECTION_NAME, recolteId);
  await deleteDoc(docRef);
}
