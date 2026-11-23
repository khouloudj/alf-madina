import { db } from "./db";

const delay = (v, ms = 300) => new Promise((r) => setTimeout(() => r(v), ms));

/** Étagères -> livres (pays) -> chapitres (villes) */
export const getShelves = () =>
  delay(db.continents.map((c) => ({
    ...c,
    books: db.countries.filter((k) => k.continentId === c.id).map((k) => {
      const cities = db.cities.filter((x) => x.countryId === k.id);
      return { ...k, chapters: cities.length, cities };
    }),
  })));
