// Couleur de l'onglet / de la couverture (color), couleur sombre (dark) et nom arabe, par étagère.
export const CONTINENTS = {
  africa: { color: "#2C6E6A", dark: "#163F3C", ar: "أفريقيا" },
  asia: { color: "#6B4570", dark: "#35203A", ar: "آسيا" },
  europe: { color: "#9C4F37", dark: "#5E2C1E", ar: "أوروبا" },
  americas: { color: "#34426A", dark: "#141C30", ar: "الأمريكتان" },
};
export const DEFAULT_CONTINENT = { color: "#8A6A2E", dark: "#4A3818", ar: "" };
export const continentOf = (slug) => CONTINENTS[slug] ?? DEFAULT_CONTINENT;
