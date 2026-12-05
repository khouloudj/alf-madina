import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useShelves } from "@/hooks/useShelves";
import BookDialog from "./BookDialog";

const LibraryContext = createContext(null);
export const useLibrary = () => useContext(LibraryContext);

/** État partagé: quel livre est ouvert. "Surprise me" ouvre un livre au hasard. */
export function LibraryProvider({ children }) {
  const { data: shelves } = useShelves();
  const [bookId, setBookId] = useState(null);

  // Le livre ouvert est relu depuis les étagères: il se met à jour quand on ajoute un chapitre.
  const book = useMemo(() => {
    for (const s of shelves ?? []) {
      const b = s.books.find((x) => x.id === bookId);
      if (b) return { ...b, continent: s.slug };
    }
    return null;
  }, [shelves, bookId]);

  const open = useCallback((b) => setBookId(typeof b === "string" ? b : b.id), []);
  const close = useCallback(() => setBookId(null), []);
  const surprise = useCallback(() => {
    const all = (shelves ?? []).flatMap((s) => s.books);
    if (all.length) setBookId(all[Math.floor(Math.random() * all.length)].id);
  }, [shelves]);

  const value = useMemo(() => ({ book, open, close, surprise }), [book, open, close, surprise]);
  return <LibraryContext.Provider value={value}>{children}<BookDialog /></LibraryContext.Provider>;
}
