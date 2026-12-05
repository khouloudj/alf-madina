/**
 * Pays et villes ajoutés par l'utilisateur, gardés dans le navigateur (localStorage).
 * TODO backend: remplacer addCountry / addCity par des appels POST /api/... quand l'API existera.
 */
const KEY = "alf-madina:additions";
const empty = () => ({ countries: [], cities: [], images: {} });

const read = () => {
  try { return { ...empty(), ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return empty(); }
};
// Retourne false si le navigateur refuse d'enregistrer (stockage plein).
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); return true; } catch { return false; } };

// petit "store" pour que React se mette à jour tout de suite
let version = 0;
const subs = new Set();
const emit = () => { version += 1; subs.forEach((f) => f()); };
export const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
export const getVersion = () => version;

const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const uid = () => `local-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** Ajoute les pays/villes locaux aux étagères reçues de l'API. */
export function mergeAdditions(shelves) {
  const a = read();
  return shelves.map((s) => {
    const extra = a.countries.filter((c) => c.shelfSlug === s.slug).map((c) => ({
      id: c.id, slug: c.slug, name: c.name, nameAr: "", flag: "", description: "", cities: [], local: true,
    }));
    const books = [...s.books, ...extra].map((b) => {
      const cities = [...b.cities, ...a.cities.filter((x) => x.bookId === b.id)].map((x) => ({ ...x, images: a.images[x.id] ?? {} }));
      return { ...b, cities, chapters: cities.length };
    });
    return { ...s, books };
  });
}

export function addCountry(shelfSlug, name) {
  const a = read();
  const country = { id: uid(), slug: slugify(name) || uid(), name: name.trim(), shelfSlug };
  write({ ...a, countries: [...a.countries, country] });
  emit();
  return country.id;
}

export function addCity(bookId, name) {
  const a = read();
  const city = { id: uid(), slug: slugify(name) || uid(), bookId, name: name.trim(), region: "", description: "" };
  write({ ...a, cities: [...a.cities, city] });
  emit();
  return city.id;
}

/** Enregistre (ou supprime si dataUrl est null) une photo d'un chapitre. slot: "story" | "p1" | "p2". */
export function setCityImage(cityId, slot, dataUrl) {
  const a = read();
  const mine = { ...(a.images[cityId] ?? {}) };
  if (dataUrl) mine[slot] = dataUrl; else delete mine[slot];
  const ok = write({ ...a, images: { ...a.images, [cityId]: mine } });
  if (ok) emit();
  return ok;
}
