import { themeOf } from "./colors";

const TILTS = [-1.5, 1, -0.6]; // petite inclinaison sur l'étagère

/** Couverture rigide: arche sur un coucher de soleil, drapeau, nom arabe et nom du pays (rien d'autre). */
export default function BookCover({ book, index = 0 }) {
  const t = themeOf(book.name);
  const long = book.name.length > 10;
  return (
    <div
      style={{ background: `linear-gradient(155deg, ${t.from}, ${t.to})`, transform: `rotate(${TILTS[index % TILTS.length]}deg)`, transformOrigin: "bottom center" }}
      className="zellij relative block h-[290px] w-[200px] shrink-0 overflow-hidden rounded-l-[3px] rounded-r-xl shadow-[0_16px_32px_rgba(0,0,0,.55)]"
    >
      <span className="absolute inset-y-0 left-0 w-2.5 bg-gradient-to-r from-brass/90 to-brass/20" aria-hidden />
      <span className="pointer-events-none absolute inset-2 left-4 rounded-md border border-brass/70" aria-hidden />
      <span className="pointer-events-none absolute inset-[14px] left-[22px] rounded-sm border border-brass/30" aria-hidden />

      <div className="absolute inset-x-[19%] top-[9%] h-[47%] overflow-hidden rounded-t-full border border-brass/80 bg-night">
        <img src={book.coverImage ?? "/images/cover-sunset.jpg"} alt="" loading="lazy" className="h-full w-full object-cover" style={{ filter: `hue-rotate(${t.hue}deg) saturate(1.1)` }} />
        <span className="absolute inset-0 bg-gradient-to-t from-night/60 to-transparent" aria-hidden />
        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 text-xl" aria-hidden>{book.flag}</span>
      </div>

      <div className="absolute inset-x-0 bottom-[10%] px-5 text-center">
        {book.nameAr && <p className="font-arabic text-2xl leading-none text-brass">{book.nameAr}</p>}
        <h3 className={`mt-1 font-display font-bold leading-tight ${long ? "text-lg" : "text-2xl"}`}>{book.name}</h3>
      </div>
    </div>
  );
}