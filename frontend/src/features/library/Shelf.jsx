import { ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollRow } from "@/hooks/useScrollRow";
import { useLibrary } from "./LibraryContext";
import BookCover from "./BookCover";

export default function Shelf({ shelf }) {
  const { ref, canLeft, canRight, scrollBy } = useScrollRow([shelf.books.length]);
  const { open } = useLibrary();
  const n = shelf.books.length;
  const arrow = "hidden h-10 w-10 place-items-center rounded-full border border-brass/60 text-brass hover:bg-brass/10 disabled:opacity-30 md:grid";

  return (
    <section className="mb-12" aria-labelledby={`shelf-${shelf.slug}`}>
      <div className="mb-3 flex items-end justify-between px-1">
        <div className="flex items-baseline gap-3">
          <h3 id={`shelf-${shelf.slug}`} className="font-display text-3xl font-bold">{shelf.name}</h3>
          <span className="text-sm text-brass">{n} {n === 1 ? "book" : "books"}</span>
        </div>
        <div className="flex gap-2">
          <button className={arrow} disabled={!canLeft} onClick={() => scrollBy(-1)} aria-label={`Scroll ${shelf.name} left`}><ChevronLeft size={20} /></button>
          <button className={arrow} disabled={!canRight} onClick={() => scrollBy(1)} aria-label={`Scroll ${shelf.name} right`}><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="rounded-t-xl bg-black/25 shadow-[inset_0_14px_30px_rgba(0,0,0,.55)]">
        {n === 0 ? (
          <p className="px-6 py-16 text-center font-display text-xl italic text-parchment/70">
            This shelf is waiting for its first book. <a href="#contribute" className="text-brass underline">Suggest a city</a>
          </p>
        ) : (
          <div ref={ref} className="no-scrollbar flex snap-x items-end gap-6 overflow-x-auto px-6 pb-1 pt-10">
            {shelf.books.map((b) => (
              <button key={b.id} onClick={() => open(b)} className="snap-start" aria-label={`Open ${b.name}, ${b.chapters} chapters`}><BookCover book={b} /></button>
            ))}
          </div>
        )}
      </div>
      <div className="plank" aria-hidden />
    </section>
  );
}
