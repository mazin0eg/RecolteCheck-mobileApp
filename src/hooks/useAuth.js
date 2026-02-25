/**
 * useAuth.js
 * ----------
 * Hook personnalisé pour gérer l'état d'authentification.
 * Écoute les changements de session Firebase Auth et expose :
 * - user : l'utilisateur connecté (ou null)
 * - loading : booléen indiquant si la vérification est en cours
 */

import { useEffect, useState } from "react";
import { ecouterAuthState } from "../services/authService";

export default function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Écoute les changements d'état d'authentification
    const unsubscribe = ecouterAuthState((firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });

    // Nettoyage de l'écouteur à la destruction du composant
    return unsubscribe;
  }, []);

  return { user, loading };
}
