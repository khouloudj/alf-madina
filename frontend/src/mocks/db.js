// Données d'exemple. Même forme que ce que le backend devra renvoyer.
export const categories = [
  { id: "taste", name: "Taste" }, { id: "listen", name: "Listen" }, { id: "discover", name: "Discover" },
  { id: "create", name: "Create" }, { id: "experience", name: "Experience" }, { id: "travel", name: "Travel" },
  { id: "secret", name: "Local Secret" },
];

export const db = {
  continents: [
    { id: "af", slug: "africa", name: "Africa" }, { id: "as", slug: "asia", name: "Asia" },
    { id: "eu", slug: "europe", name: "Europe" }, { id: "am", slug: "americas", name: "Americas" },
  ],
  countries: [
    { id: "tn", continentId: "af", slug: "tunisia", name: "Tunisia", nameAr: "تونس", flag: "🇹🇳", description: "Where the desert meets the sea." },
    { id: "sy", continentId: "as", slug: "syria", name: "Syria", nameAr: "سوريا", flag: "🇸🇾", description: "A coast of old stories and new harbours." },
  ],
  cities: [
    { id: "gabes", countryId: "tn", slug: "gabes", name: "Gabès", region: "South-east Tunisia", description: "The oasis that reaches the sea.", org: "JCI ENIG Gabès Sud" },
    { id: "lattakia", countryId: "sy", slug: "lattakia", name: "Lattakia", region: "Syrian coast", description: "A Mediterranean port with a long memory.", org: "JCI Syria" },
  ],
};
