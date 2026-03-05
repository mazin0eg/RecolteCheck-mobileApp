/**
 * firebase.js
 * ----------
 * Initialise et exporte les services Firebase utilisés dans l'application :
 * - Authentication (email / mot de passe)
 * - Firestore (base de données NoSQL)
 * - Storage (stockage de fichiers, prévu pour une évolution future)
 *
 * Ce fichier est le point d'entrée unique pour toute interaction Firebase.
 */

import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import {
    getReactNativePersistence,
    initializeAuth,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Configuration Firebase (projet RécolteCheck)
// Les clés sont stockées dans .env (préfixe EXPO_PUBLIC_)
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.EXPO_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

// Initialisation de l'application Firebase
const app = initializeApp(firebaseConfig);

// Initialisation de l'authentification avec persistance via AsyncStorage
// Cela permet de garder l'utilisateur connecté entre les sessions
const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage),
});

// Initialisation de Firestore (base de données)
const db = getFirestore(app);

// Initialisation de Storage (stockage de fichiers)
const storage = getStorage(app);

export { app, auth, db, storage };

