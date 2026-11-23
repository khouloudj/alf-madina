import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useLibrary } from "./LibraryContext";
import BookCover from "./BookCover";

/** Le livre s'ouvre au centre (même layoutId que sa couverture sur l'étagère) et montre ses chapitres. */
export default function BookDialog() {
  const { book, close } = useLibrary();
  const closeRef = useRef(null);

  useEffect(() => {
    if (!book) return;
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [book, close]);

  return (
    <AnimatePresence>
      {book && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center p-3 md:p-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="absolute inset-0 cursor-default bg-night/85 backdrop-blur-sm" onClick={close} aria-label="Close" tabIndex={-1} />
          <div role="dialog" aria-modal="true" aria-label={`${book.name}, a book of ${book.chapters} chapters`}
            className="stars relative flex max-h-[92svh] w-full max-w-4xl flex-col items-center gap-8 overflow-y-auto rounded-2xl border border-brass/50 p-6 shadow-2xl md:flex-row md:items-start md:p-10">
            <button ref={closeRef} onClick={close} aria-label="Close" className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full border border-brass/50 text-brass hover:bg-brass/10"><X size={20} /></button>
            <BookCover book={book} size="lg" />
            <div className="w-full flex-1">
              <h2 className="font-display text-4xl font-bold md:text-5xl">{book.name}</h2>
              {book.nameAr && <p className="font-arabic text-3xl text-brass">{book.nameAr}</p>}
              <p className="mt-3 font-display text-xl italic text-brass">{book.description}</p>
              <h3 className="mb-3 mt-8 text-xs tracking-[0.25em] text-parchment/70">TABLE OF CONTENTS</h3>
              <ul className="divide-y divide-brass/30 border-y border-brass/30">
                {book.cities.map((c, i) => (
                  <motion.li key={c.id} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 + i * 0.1 }} className="py-4">
                    <div className="flex items-baseline justify-between gap-4"><span className="font-display text-2xl md:text-3xl">{c.name}</span><span className="text-sm text-parchment/70">{c.region}</span></div>
                    <p className="mt-1 text-sm text-parchment/80">{c.description}</p>
                    {c.org && <p className="mt-1 text-xs text-brass">Chapter created with the contribution of {c.org}</p>}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
