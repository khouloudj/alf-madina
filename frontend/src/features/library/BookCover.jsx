const TILTS = [-1.5, 1, -0.6]; // petite inclinaison, comme sur la maquette
const ART = "/images/cover-art.jpg"; // illustration de couverture (sans titre): le nom du pays est écrit par-dessus

/** Couverture rigide illustrée: l'image + le nom du pays (et son nom arabe). */
export default function BookCover({ book, index = 0 }) {
  const long = book.name.length > 9;
  return (
    <div
      className="relative block h-[290px] w-[200px] shrink-0 rounded-l-[3px] rounded-r-[10px] [box-shadow:12px_14px_26px_rgba(40,22,8,.45)]"
      style={{ transform: `rotate(${TILTS[index % TILTS.length]}deg)`, transformOrigin: "bottom center" }}
    >
      {/* tranche des pages */}
      <span className="absolute -right-[7px] bottom-1.5 top-1.5 w-[9px] rounded-r-[3px] shadow-[2px_3px_5px_rgba(0,0,0,.3)] [background:repeating-linear-gradient(#FFFDF7_0_2px,#D8CBA8_2px_3px)]" aria-hidden />
      <img src={book.cover ?? ART} alt="" className="absolute inset-0 h-full w-full rounded-l-[3px] rounded-r-[10px] object-cover" draggable="false" />
      {/* reliure sombre à gauche + léger reflet */}
      <span className="pointer-events-none absolute inset-y-0 left-0 w-[16px] rounded-l-[3px] bg-gradient-to-r from-black/50 via-black/15 to-transparent" aria-hidden />
      <span className="pointer-events-none absolute inset-0 rounded-l-[3px] rounded-r-[10px] [box-shadow:inset_0_0_0_1px_rgba(255,255,255,.15)]" aria-hidden />

      {/* nom du pays, à la place de l'ancien titre */}
      <div className="absolute left-[46px] right-[14px] top-[50px] flex flex-col items-center text-center [text-shadow:0_1px_0_rgba(255,236,214,.55)]">
        <h3 className={`break-words font-display font-bold uppercase leading-tight tracking-[.06em] text-[#4A1A4F] ${long ? "text-[21px]" : "text-[29px]"}`}>{book.name}</h3>
        {book.nameAr && <p className="mt-0.5 font-arabic text-[26px] leading-tight text-[#4A1A4F]">{book.nameAr}</p>}
      </div>
    </div>
  );
}