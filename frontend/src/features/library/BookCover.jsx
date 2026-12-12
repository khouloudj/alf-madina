import { continentOf } from "./continents";

const TILTS = [-1.5, 1, -0.6]; // petite inclinaison, comme sur la maquette

/** Couverture rigide: couleur du continent, cadre doré, emblème, nom du pays (et rien d'autre). */
export default function BookCover({ book, continent, index = 0 }) {
  const c = continentOf(continent);
  const long = book.name.length > 9;
  return (
    <div
      className="relative block h-[290px] w-[200px] shrink-0 rounded-l-[3px] rounded-r-[10px] [box-shadow:12px_14px_26px_rgba(40,22,8,.45),inset_10px_0_12px_rgba(0,0,0,.35)]"
      style={{
        background: `linear-gradient(100deg, ${c.dark}, ${c.color} 14%, ${c.color} 88%, ${c.dark})`,
        transform: `rotate(${TILTS[index % TILTS.length]}deg)`,
        transformOrigin: "bottom center",
      }}
    >
      {/* tranche des pages */}
      <span className="absolute -right-[7px] bottom-1.5 top-1.5 w-[9px] rounded-r-[3px] shadow-[2px_3px_5px_rgba(0,0,0,.3)] [background:repeating-linear-gradient(#FFFDF7_0_2px,#D8CBA8_2px_3px)]" aria-hidden />
      {/* cadre doré */}
      <span className="pointer-events-none absolute inset-[14px] left-[22px] rounded-[2px] border-2 border-[#D9B88A] [box-shadow:0_0_0_1px_rgba(217,184,138,.4)]" aria-hidden />

      <div className="absolute inset-x-[30px] inset-y-0 flex flex-col items-center justify-center text-center">
        <svg width="46" height="46" viewBox="0 0 46 46" fill="none" stroke="#E9CF93" strokeWidth="1.5" aria-hidden>
          <circle cx="23" cy="23" r="18" />
          <path d="M23 5v36M5 23h36M12 12l22 22M34 12L12 34" opacity=".6" />
        </svg>
        <h3 className={`mt-9 break-words font-display font-bold uppercase leading-tight tracking-[.04em] text-[#E9CF93] ${long ? "text-[22px]" : "text-[28px]"}`}>{book.name}</h3>
        {book.nameAr && <p className="mt-1 font-arabic text-[26px] leading-tight text-[#E9CF93]">{book.nameAr}</p>}
        <span className="mt-3 w-[70px] border-t border-[#D9B88A]" aria-hidden />
      </div>
    </div>
  );
}
