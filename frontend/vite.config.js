import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
  // Quand le backend tourne en local, /api est redirigé vers lui (évite les soucis de CORS en dev)
  server: { proxy: { "/api": "http://localhost:5000" } },
});
