/**
 * validation.js
 * -------------
 * Fonctions utilitaires de validation des entrées utilisateur.
 * Utilisées dans les formulaires pour éviter les données incorrectes.
 */

/**
 * Vérifie qu'un email est valide.
 * @param {string} email
 * @returns {boolean}
 */
export function estEmailValide(email) {
  if (!email || typeof email !== "string") return false;
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

/**
 * Vérifie qu'un mot de passe respecte les contraintes minimales.
 * Minimum 6 caractères (requis par Firebase).
 * @param {string} password
 * @returns {boolean}
 */
export function estMotDePasseValide(password) {
  return typeof password === "string" && password.length >= 6;
}

/**
 * Vérifie qu'une chaîne n'est pas vide.
 * @param {string} valeur
 * @returns {boolean}
 */
export function estNonVide(valeur) {
  return typeof valeur === "string" && valeur.trim().length > 0;
}

/**
 * Vérifie qu'un nombre est positif.
 * @param {number} nombre
 * @returns {boolean}
 */
export function estNombrePositif(nombre) {
  return typeof nombre === "number" && nombre > 0;
}

/**
 * Vérifie qu'une date est valide (format ISO ou objet Date).
 * @param {string|Date} date
 * @returns {boolean}
 */
export function estDateValide(date) {
  if (!date) return false;
  const d = new Date(date);
  return !isNaN(d.getTime());
}
