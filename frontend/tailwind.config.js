export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: "#1E0A1F",   // ciel de nuit
        dusk: "#3A1238",    // étagère / cartes sombres
        brass: "#D9A441",   // or
        parchment: "#F6EBD9", // papier
        ink: "#2A0F26",     // texte sur clair
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        arabic: ['"Amiri"', "serif"],
        sans: ['"Manrope"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
