// Dos de livre "bientôt" par étagère (décor). Un pays ajouté qui porte le même nom prend leur place.
export const SOON = {
  africa: [["Morocco", "Egypt", "Algeria"], ["Kenya", "Senegal", "Ethiopia"]],
  asia: [["Lebanon", "Jordan", "Türkiye"], ["Japan", "India", "Oman"]],
  europe: [["France", "Italy", "Spain"], ["Greece", "Portugal", "Norway"]],
  americas: [["Canada", "Mexico", "Cuba"], ["Brazil", "Peru", "Chile"]],
};

/** Compare sans tenir compte des majuscules ni des accents (Türkiye = turkiye). */
export const norm = (s) => s.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

/** Étagère où un pays "bientôt" existe déjà, ou undefined. */
export function findSoonShelf(name) {
  const n = norm(name);
  if (!n) return undefined;
  return Object.keys(SOON).find((slug) => SOON[slug].flat().some((x) => norm(x) === n));
}
