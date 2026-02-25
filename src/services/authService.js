/**
 * authService.js
 * --------------
 * Service d'authentification.
 * Gère l'inscription, la connexion, la déconnexion et la mise à jour du profil.
 * Utilise Firebase Authentication (email / mot de passe).
 */

import {
    createUserWithEmailAndPassword,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    signOut,
    updateProfile
} from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

/**
 * Inscrit un nouvel agriculteur.
 * Crée un compte Firebase Auth + un document dans la collection "users".
 * @param {string} email - Email de l'agriculteur
 * @param {string} password - Mot de passe (min. 6 caractères)
 * @param {string} nom - Nom complet de l'agriculteur
 * @returns {Object} L'utilisateur Firebase créé
 */
export async function inscrireAgriculteur(email, password, nom) {
  // Création du compte dans Firebase Auth
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  // Mise à jour du displayName dans Firebase Auth
  await updateProfile(user, { displayName: nom });

  // Création du document utilisateur dans Firestore
  await setDoc(doc(db, "users", user.uid), {
    uid: user.uid,
    email: email,
    nom: nom,
    telephone: "",
    adresse: "",
    creeLe: new Date().toISOString(),
    modifieLe: new Date().toISOString(),
  });

  return user;
}

/**
 * Connecte un agriculteur existant.
 * @param {string} email - Email de l'agriculteur
 * @param {string} password - Mot de passe
 * @returns {Object} L'utilisateur Firebase connecté
 */
export async function connecterAgriculteur(email, password) {
  const userCredential = await signInWithEmailAndPassword(auth, email, password);
  return userCredential.user;
}

/**
 * Déconnecte l'agriculteur actuel.
 */
export async function deconnecterAgriculteur() {
  await signOut(auth);
}

/**
 * Récupère le profil Firestore de l'utilisateur connecté.
 * @param {string} uid - Identifiant unique de l'utilisateur
 * @returns {Object|null} Les données du profil ou null
 */
export async function recupererProfil(uid) {
  const docRef = doc(db, "users", uid);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? docSnap.data() : null;
}

/**
 * Met à jour le profil Firestore de l'agriculteur.
 * @param {string} uid - Identifiant unique de l'utilisateur
 * @param {Object} donnees - Les champs à mettre à jour (nom, telephone, adresse…)
 */
export async function mettreAJourProfil(uid, donnees) {
  const docRef = doc(db, "users", uid);
  await setDoc(
    docRef,
    {
      ...donnees,
      uid,
      modifieLe: new Date().toISOString(),
    },
    { merge: true }
  );
}

/**
 * Écoute les changements d'état d'authentification (connexion / déconnexion).
 * @param {Function} callback - Fonction appelée avec l'utilisateur (ou null)
 * @returns {Function} Fonction de désabonnement
 */
export function ecouterAuthState(callback) {
  return onAuthStateChanged(auth, callback);
}
