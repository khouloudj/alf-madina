import { useEffect, useRef, useState } from "react";
import { findSoonShelf } from "./soon";

/** Fenêtre "Add a country": choisir le continent + le nom du pays, ça crée un nouveau livre. */
export default function AddCountryDialog({ shelves, defaultShelf, onClose, onAdd }) {
  const [shelf, setShelf] = useState(defaultShelf ?? shelves[0]?.slug ?? "");
  const [name, setName] = useState("");
  const inputRef = useRef(null);
  const trimmed = name.trim();
  const soonShelf = findSoonShelf(trimmed); // ce pays a déjà un dos "bientôt" sur une étagère
  const soonName = shelves.find((s) => s.slug === soonShelf)?.name;
  const exists = shelves.some((s) => s.books.some((b) => b.name.toLowerCase() === trimmed.toLowerCase()));

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = (e) => {
    e.preventDefault();
    if (!trimmed || exists) return;
    onAdd(soonShelf ?? shelf, trimmed);
  };
  const field = "w-full border border-[#B9A47E] bg-[#FFFDF7] px-3 py-2.5 text-ink placeholder:text-ink/50";

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-night/90 p-4 backdrop-blur-sm">
      <button className="absolute inset-0 cursor-default" onClick={onClose} aria-label="Close" tabIndex={-1} />
      <form onSubmit={submit} role="dialog" aria-modal="true" aria-label="Add a country" className="relative w-full max-w-[380px] rounded-md bg-[#FBF5E6] p-7 text-ink shadow-[0_24px_50px_rgba(0,0,0,.5)]">
        <p className="text-xs font-semibold tracking-[.18em] text-[#5C1049]">NEW BOOK</p>
        <h3 className="mb-2 mt-1 font-display text-4xl font-bold">Add a country</h3>
        <p className="mb-4 text-sm">Each country is a book. You will add its cities as chapters.</p>

        <label htmlFor="add-continent" className="mb-1 block font-semibold">Continent</label>
        <select id="add-continent" value={soonShelf ?? shelf} disabled={!!soonShelf} onChange={(e) => setShelf(e.target.value)} className={`${field} mb-3.5 disabled:opacity-70`}>
          {shelves.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}
        </select>

        <label htmlFor="add-country" className="mb-1 block font-semibold">Country name</label>
        <input id="add-country" ref={inputRef} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Morocco" className={field} maxLength={40} />
        {soonShelf && !exists && <p className="mt-1 text-sm text-[#2C6E6A]">{trimmed} is already waiting on the {soonName} shelf. That book will open up.</p>}
        {exists && <p className="mt-1 text-sm text-[#B8654A]" role="alert">This country is already on a shelf.</p>}

        <div className="mt-5 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="min-h-[44px] rounded-full border-2 border-[#5C1049] px-5 font-semibold text-[#5C1049] hover:bg-[#5C1049]/10">Cancel</button>
          <button type="submit" disabled={!trimmed || exists} className="min-h-[44px] rounded-full bg-[#2C6E6A] px-5 font-semibold text-white disabled:opacity-50">Add book</button>
        </div>
      </form>
    </div>
  );
}
