# A Thousand and One Cities

```
alf-madina/
├── frontend/   React + Vite + Tailwind (landing page)
└── backend/    Node + Express + MongoDB (à ajouter)
```

## Frontend
```
cd frontend && cp .env.example .env && npm install && npm run dev
```

### Structure (src/)
```
app/          App.jsx : assemble les sections de la landing page
config/       env.js (variables VITE_*)
services/     http.js + library.service.js : seuls à parler à l'API
mocks/        données d'exemple (VITE_USE_MOCK=true)
hooks/        useShelves, useScrollRow, useDebounce, useActiveSection, useScrolled
components/   layout/ (Navbar, Footer) · ui/ (Skeleton, ErrorState)
features/
  hero/       Hero (image de fond public/images/hero-plate.jpg + texte HTML)
  library/    LibraryContext, LibraryBrowser, Shelf, BookCover, BookDialog
  sections/   Contribute
styles/       index.css
```
Alias `@` = `src`. Flux: composant -> hook (TanStack Query) -> service -> API.

### Brancher le backend
1. `.env` : `VITE_USE_MOCK=false` (le proxy Vite envoie `/api` vers `http://localhost:5000`).
2. `GET /api/library` doit renvoyer la forme décrite dans `services/library.service.js` (exemple: `mocks/db.js`).
