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
    // spine: true = dos de livre. Il prend la place de son dos "soon" s'il y en a un.
    { id: "ma", continentId: "af", slug: "morocco", name: "Morocco", nameAr: "المغرب", flag: "🇲🇦", description: "Where the mountains meet the ocean.", spine: true },
    { id: "eg", continentId: "af", slug: "egypt", name: "Egypt", nameAr: "مصر", flag: "🇪🇬", description: "The gift of the Nile.", spine: true },
    { id: "sy", continentId: "as", slug: "syria", name: "Syria", nameAr: "سوريا", flag: "🇸🇾", description: "A coast of old stories and new harbours." },
  ],
  cities: [
    { id: "gabes", countryId: "tn", slug: "gabes", name: "Gabès", region: "South-east Tunisia", description: "The oasis that reaches the sea.", org: "JCI ENIG Gabès Sud" },
    { id: "marrakech", countryId: "ma", slug: "marrakech", name: "Marrakech", region: "Southern Morocco", description: "The red city at the foot of the Atlas.", org: "JCI Marrakech" },
    { id: "cairo", countryId: "eg", slug: "cairo", name: "Cairo", region: "Northern Egypt", description: "A thousand minarets and one great river." },
    { id: "lattakia", countryId: "sy", slug: "lattakia", name: "Lattakia", region: "Syrian coast", description: "A Mediterranean port with a long memory.", org: "JCI Syria" },
  ],
};