// Couleurs des livres, partagées par la couverture, le dos de livre et le livre ouvert.
// Ainsi le livre ouvert a la même couleur que le livre sur lequel on a cliqué.

// Grands livres (couverture illustrée)
export const THEMES = [
  { from: "#5C1049", to: "#24081F", hue: 0 },
  { from: "#6B1D2E", to: "#26090F", hue: -18 },
  { from: "#40215F", to: "#170A29", hue: 22 },
  { from: "#4A1A3A", to: "#1C0A18", hue: 38 },
];

// Dos de livre
export const SPINE_PALETTE = [
  ["#1F2A44", "#34426A"],
  ["#7A3E2B", "#B8654A"],
  ["#5A3D27", "#8A5E3B"],
  ["#1E4E4B", "#2C6E6A"],
  ["#4A2E4F", "#6B4570"],
];

const hash = (name) => [...name].reduce((a, c) => a + c.charCodeAt(0), 0);
export const themeOf = (name) => THEMES[hash(name) % THEMES.length];
export const spineColorsOf = (name) => SPINE_PALETTE[hash(name) % SPINE_PALETTE.length];

/** Couleur principale d'un livre (celle de sa couverture ou de son dos). */
export function bookColor(book) {
  return book.local || book.spine ? spineColorsOf(book.name)[0] : themeOf(book.name).from;
}