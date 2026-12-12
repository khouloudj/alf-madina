import { ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollRow } from "@/hooks/useScrollRow";
import { useLibrary } from "./LibraryContext";
import { continentOf } from "./continents";
import BookCover from "./BookCover";
import Spine from "./Spine";
import { spineColorsOf } from "./colors";

import { SOON, norm } from "./soon";

/** Un pays ajouté: dos de livre cliquable (même style que les dos "bientôt", sans le mot soon). */
function SpineBook({ book, index, tilt = 0, onOpen }) {
  return (
    <button onClick={() => onOpen(book)} className="shrink-0 snap-start transition-transform duration-200 hover:-translate-y-2.5 focus-visible:-translate-y-2.5" aria-label={`Open the book ${book.name}`}>
      <Spine name={book.name} index={index} tilt={tilt} colors={spineColorsOf(book.name)} />
    </button>
  );
}

export default function Shelf({ shelf, showSoon = true }) {
  const { ref, canLeft, canRight, scrollBy } = useScrollRow([shelf.books.length]);
  const { open } = useLibrary();
  const n = shelf.books.length;
  const c = continentOf(shelf.slug);
  const [before, after] = showSoon ? SOON[shelf.slug] ?? [[], []] : [[], []];

  // Livres de la base (Tunisia, Syria): grande couverture. Pays ajoutés: dos de livre.
  const isSpine = (b) => b.local || b.spine; // pays ajouté dans le navigateur, ou "spine: true" dans db.js
  const covers = shelf.books.filter((b) => !isSpine(b));
  const added = shelf.books.filter(isSpine);
  const slotted = new Set();
  const slot = (nm, i, tilt = 0) => {
    const b = added.find((x) => norm(x.name) === norm(nm));
    if (!b) return <Spine key={`s${nm}`} name={`${nm} · soon`} index={i} tilt={tilt} />;
    slotted.add(b.id); // ce dos "bientôt" devient le vrai livre, à la même place
    return <SpineBook key={b.id} book={b} index={i} tilt={tilt} onOpen={open} />;
  };
  const beforeNodes = before.map((nm, i) => slot(nm, i));
  const afterNodes = after.map((nm, i) => slot(nm, i + 3, i === after.length - 1 ? 4 : 0));
  const extras = added.filter((b) => !slotted.has(b.id));
  const arrow = "hidden h-10 w-10 place-items-center rounded-full border border-brass/60 text-brass hover:bg-brass/10 disabled:opacity-30 md:grid";

  return (
    <section className="mb-14" aria-labelledby={`shelf-${shelf.slug}`}>
      <div className="flex items-end justify-between">
        {/* onglet coloré du continent */}
        <h3 id={`shelf-${shelf.slug}`} className="inline-block -rotate-1 px-[22px] py-1.5 font-sans text-lg font-semibold text-white shadow-[0_3px_8px_rgba(0,0,0,.35)]" style={{ background: c.color }}>
          {shelf.name}{c.ar && <> / <span className="font-arabic">{c.ar}</span></>}
          <span className="sr-only">, {n} {n === 1 ? "book" : "books"}</span>
        </h3>
        <div className="flex gap-2">
          <button className={arrow} disabled={!canLeft} onClick={() => scrollBy(-1)} aria-label={`Scroll ${shelf.name} left`}><ChevronLeft size={20} /></button>
          <button className={arrow} disabled={!canRight} onClick={() => scrollBy(1)} aria-label={`Scroll ${shelf.name} right`}><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="shelf-case mt-3.5">
        {n === 0 ? (
          <p className="px-6 py-16 text-center font-display text-xl italic text-[#5A4630]">
            This shelf is waiting for its first book. <a href="#contribute" className="underline">Suggest a city</a>
          </p>
        ) : (
          <div ref={ref} className="no-scrollbar flex min-h-[300px] snap-x items-end gap-1 overflow-x-auto overflow-y-hidden px-8 pb-0 pt-7">
            {beforeNodes}
            {covers.map((b, i) => (
              <button key={b.id} onClick={() => open(b)} className="mx-3 shrink-0 snap-start transition-transform duration-200 hover:-translate-y-2.5 focus-visible:-translate-y-2.5" aria-label={`Open the book ${b.name}`}>
                <BookCover book={b} continent={shelf.slug} index={i} />
              </button>
            ))}
            {extras.map((b, i) => <SpineBook key={b.id} book={b} index={i + 1} onOpen={open} />)}
            {afterNodes}
          </div>
        )}
      </div>
      <div className="shelf-plank" aria-hidden />
    </section>
  );
}