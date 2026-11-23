import { motion } from "framer-motion";

// Thème Schéhérazade: velours prune, filets d'or, fenêtre en arche sur un coucher de soleil
const THEMES = [
  { from: "#5C1049", to: "#24081F", hue: 0 },
  { from: "#6B1D2E", to: "#26090F", hue: -18 },
  { from: "#40215F", to: "#170A29", hue: 22 },
  { from: "#4A1A3A", to: "#1C0A18", hue: 38 },
];
const themeOf = (name) => THEMES[[...name].reduce((a, c) => a + c.charCodeAt(0), 0) % THEMES.length];

/** Même layoutId sur l'étagère et sur la page pays => le livre voyage d'une page à l'autre. */
export default function BookCover({ book, size = "md" }) {
  const t = themeOf(book.name);
  const lg = size === "lg";
  return (
    <motion.div layoutId={`book-${book.slug}`} whileHover={lg ? undefined : { y: -12 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}
      style={{ background: `linear-gradient(155deg, ${t.from}, ${t.to})` }}
      className={`zellij relative aspect-[2/3] shrink-0 overflow-hidden rounded-l-[3px] rounded-r-xl shadow-[0_16px_32px_rgba(0,0,0,.55)] ${lg ? "w-56 md:w-72" : "w-36 md:w-44"}`}>
      <span className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-brass/90 to-brass/20" aria-hidden />
      <span className="pointer-events-none absolute inset-2 left-4 rounded-md border border-brass/70" aria-hidden />
      <span className="pointer-events-none absolute inset-[14px] left-[22px] rounded-sm border border-brass/30" aria-hidden />

      <div className="absolute inset-x-[19%] top-[9%] h-[47%] overflow-hidden rounded-t-full border border-brass/80 bg-night">
        <img src={book.coverImage ?? "/images/cover-sunset.jpg"} alt="" loading="lazy" className="h-full w-full object-cover" style={{ filter: `hue-rotate(${t.hue}deg) saturate(1.1)` }} />
        <span className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" aria-hidden />
        <span className={`absolute bottom-1 left-1/2 -translate-x-1/2 ${lg ? "text-3xl" : "text-xl"}`} aria-hidden>{book.flag}</span>
      </div>

      <div className="absolute inset-x-0 bottom-[6%] px-5 text-center">
        {book.nameAr && <p className={`font-arabic leading-none text-brass ${lg ? "text-3xl" : "text-xl"}`}>{book.nameAr}</p>}
        <h3 className={`mt-1 font-display font-bold leading-tight ${lg ? "text-3xl" : "text-lg md:text-xl"}`}>{book.name}</h3>
        <p className="mt-1 text-[11px] tracking-widest text-brass md:text-xs">✦ {book.chapters} {book.chapters === 1 ? "CHAPTER" : "CHAPTERS"} ✦</p>
      </div>
    </motion.div>
  );
}
