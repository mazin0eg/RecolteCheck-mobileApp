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
const firebaseConfig = {
  apiKey: "AIzaSyCQeE8DlmmvdDwIdNoNhztMLeX__2hUMgY",
  authDomain: "recoltecheck-d9218.firebaseapp.com",
  projectId: "recoltecheck-d9218",
  storageBucket: "recoltecheck-d9218.firebasestorage.app",
  messagingSenderId: "385240627872",
  appId: "1:385240627872:web:edbaba4ac861058ea9a7c5",
  measurementId: "G-2SK6HFQXMD",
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

