import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { useShelves } from "@/hooks/useShelves";
import BookDialog from "./BookDialog";

const LibraryContext = createContext(null);
export const useLibrary = () => useContext(LibraryContext);

/** État partagé: quel livre est ouvert. "Surprise me" ouvre un livre au hasard. */
export function LibraryProvider({ children }) {
  const { data: shelves } = useShelves();
  const [book, setBook] = useState(null);
  const close = useCallback(() => setBook(null), []);
  const surprise = useCallback(() => {
    const all = (shelves ?? []).flatMap((s) => s.books);
    if (all.length) setBook(all[Math.floor(Math.random() * all.length)]);
  }, [shelves]);
  const value = useMemo(() => ({ book, open: setBook, close, surprise }), [book, close, surprise]);
  return <LibraryContext.Provider value={value}>{children}<BookDialog /></LibraryContext.Provider>;
}
