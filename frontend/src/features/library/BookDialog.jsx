import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Play, X } from "lucide-react";
import { useLibrary } from "./LibraryContext";
import { continentOf } from "./continents";
import { addCity, setCityImage } from "@/services/local-additions";
import { fileToDataUrl } from "./imageUpload";
import ImageSlot from "./ImageSlot";

/** Pages du livre: couverture/intro, sommaire, puis 4 pages par ville (histoire, photos, vidéo, contribuer). */
function buildPages(book) {
  const pages = [{ type: "intro" }, { type: "toc" }];
  book.cities.forEach((c, i) => {
    pages.push({ type: "story", c, i }, { type: "photos", c, i }, { type: "video", c, i }, { type: "add", c, i });
  });
  return pages;
}

const label = "text-[11px] font-semibold tracking-[.18em] text-[#2C6E6A]";
const dashed = "block w-full border-2 border-dashed border-[#8A6A4A] p-4 text-left font-semibold hover:bg-black/5";

const PLACEHOLDER = "[Your story] A few lines about this place: what it looks like, who you met there and why a visitor should not miss it.";

/** Formulaire "Add a city chapter" de la page Contents. */
function AddCityForm({ onAdd }) {
  const [name, setName] = useState("");
  const submit = (e) => { e.preventDefault(); if (!name.trim()) return; onAdd(name.trim()); setName(""); };
  return (
    <form onSubmit={submit} className="mt-4">
      <label htmlFor="add-city" className="mb-1 block font-semibold">Add a city chapter</label>
      <input id="add-city" value={name} onChange={(e) => setName(e.target.value)} placeholder="City name" maxLength={40}
        className="w-full border border-[#B9A47E] bg-[#FFFDF7] px-3 py-2.5 text-ink placeholder:text-ink/50" />
      <button type="submit" disabled={!name.trim()} className="mt-2.5 min-h-[44px] rounded-full bg-[#2C6E6A] px-6 font-semibold text-white disabled:opacity-50">+ Add chapter</button>
    </form>
  );
}

/** Bouton de la page "Add to this chapter": remplit le premier emplacement photo libre. */
function AddPhotoButton({ city }) {
  const inputRef = useRef(null);
  const [msg, setMsg] = useState("");
  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    const slot = ["p1", "p2"].find((k) => !city.images?.[k] && !city.photos?.[k === "p1" ? 0 : 1]);
    if (!slot) return setMsg("Both photo spots are full. Use Change on the photos page.");
    try {
      const ok = setCityImage(city.id, slot, await fileToDataUrl(file));
      setMsg(ok ? "Photo added. See the photos page." : "Not enough browser storage. Try a smaller photo.");
    } catch { setMsg("This file is not a readable image."); }
  };
  return (
    <>
      <button type="button" className={dashed} onClick={() => inputRef.current?.click()}>+ Add a photo</button>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} tabIndex={-1} />
      {msg && <p role="status" className="text-xs text-[#6B5640]">{msg}</p>}
    </>
  );
}

function Page({ page, book, goTo, onAddCity }) {
  const chap = page.c ? `CHAPTER ${page.i + 1} · ${page.c.name.toUpperCase()}` : "";
  switch (page.type) {
    case "intro":
      return (
        <div className="pt-8 text-center">
          <p className="text-xs font-semibold tracking-[.18em] text-[#2C6E6A]">A BOOK OF {book.cities.length} CHAPTER{book.cities.length === 1 ? "" : "S"}</p>
          <h3 className="mt-2 font-display text-5xl font-bold leading-none">{book.name}</h3>
          {book.nameAr && <p className="font-arabic text-3xl text-[#5C1049]">{book.nameAr}</p>}
          <div className="mx-auto my-4 w-14 border-t border-[#B9A47E]" />
          {book.description && <p className="font-display text-xl italic">{book.description}</p>}
          <p className="mt-4 text-sm">Each city is a chapter. Open the contents to read one, or add your own city.</p>
        </div>
      );
    case "toc":
      return (
        <div>
          <h3 className="mb-2 font-display text-3xl font-bold">Contents</h3>
          {book.cities.length === 0 && <p>No chapters yet. Add the first city of this book.</p>}
          <ul className="max-h-[190px] overflow-y-auto">
            {book.cities.map((c, i) => (
              <li key={c.id} className="border-b border-dotted border-[#B9A47E]">
                <button onClick={() => goTo(1 + i * 2)} className="flex w-full gap-2 py-2.5 text-left text-[15px] hover:text-[#5C1049]">
                  <span className="flex-1">{i + 1}. {c.name}</span>
                  <span className="font-semibold text-[#5C1049]">{3 + 4 * i}</span>
                </button>
              </li>
            ))}
          </ul>
          <AddCityForm onAdd={onAddCity} />
        </div>
      );
    case "story":
      return (
        <div>
          <p className={label}>{chap}</p>
          <ImageSlot cityId={page.c.id} slot="story" src={page.c.images?.story ?? page.c.image} alt={page.c.name} className="mt-2 h-[150px] w-full shadow-md" />
          <p className="mt-4 text-xs font-semibold tracking-[.18em] text-[#B8654A]">{(page.c.category ?? "DISCOVER").toUpperCase()}</p>
          <h3 className="font-display text-[28px] font-bold leading-tight">{page.c.name}</h3>
          <p className="mt-1 text-xs text-[#6B5640]">{page.c.region}</p>
          <p className="mt-2">{page.c.description || PLACEHOLDER}</p>
          {page.c.org && <p className="mt-2 text-xs text-[#6B5640]">Chapter created with the contribution of {page.c.org}</p>}
        </div>
      );
    case "photos":
      return (
        <div>
          <p className={label}>{chap}</p>
          {["p1", "p2"].map((slot, k) => (
            <figure key={slot} className={`mt-3 bg-[#FFFDF7] p-2 shadow-md ${k ? "ml-3 rotate-2" : "mr-2 -rotate-2"}`}>
              <ImageSlot cityId={page.c.id} slot={slot} src={page.c.images?.[slot] ?? page.c.photos?.[k]} alt={`${page.c.name}, photo ${k + 1}`} className="h-[130px] w-full" />
              <figcaption className="pt-1 text-center text-xs text-[#6B5640]">{page.c.name}</figcaption>
            </figure>
          ))}
        </div>
      );
    case "video":
      return (
        <div>
          <p className={label}>{chap}</p>
          <h3 className="mb-1 font-display text-[26px] font-bold">Watch the city</h3>
          <p className="mb-3">Videos stay on YouTube. Paste a link and the player appears here.</p>
          <div className="grid h-[150px] place-items-center bg-night shadow-md"><Play size={44} className="text-brass" /></div>
          <label htmlFor={`yt-${page.i}`} className="mt-4 block font-semibold">YouTube link</label>
          <input id={`yt-${page.i}`} type="text" placeholder="https://youtu.be/..." className="mt-1 w-full border border-[#B9A47E] bg-[#FFFDF7] px-3 py-2.5" />
          <button type="button" className="mt-2 min-h-[44px] rounded-full bg-[#5C1049] px-5 font-semibold text-parchment">Add video</button>
        </div>
      );
    case "add":
      return (
        <div>
          <p className={label}>{chap}</p>
          <h3 className="mb-1 font-display text-[26px] font-bold">Add to this chapter</h3>
          <p className="mb-4">Share a dish, a sound, a hidden place or a tradition. Everything is reviewed before it appears.</p>
          <div className="space-y-2.5">
            <AddPhotoButton city={page.c} />
            <button type="button" className={dashed}>+ Add a video link</button>
            <button type="button" className={dashed}>+ Write a story</button>
          </div>
        </div>
      );
    default:
      return null;
  }
}

/** Livre ouvert à deux pages, avec sommaire et chapitres. */
export default function BookDialog() {
  const { book, close } = useLibrary();
  const closeRef = useRef(null);
  const [spread, setSpread] = useState(0);
  const pages = book ? buildPages(book) : [];
  const last = Math.max(0, Math.ceil(pages.length / 2) - 1);

  const bookId = book?.id;
  useEffect(() => { setSpread(0); }, [bookId]);

  const prev = useCallback(() => setSpread((s) => Math.max(0, s - 1)), []);
  const next = useCallback(() => setSpread((s) => Math.min(last, s + 1)), [last]);

  useEffect(() => {
    if (!book) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    // ne pas déclencher les flèches quand on écrit dans un champ
    const onArrow = (e) => { if (e.key !== "Escape" && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; onKey(e); };
    document.addEventListener("keydown", onArrow);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onArrow); document.body.style.overflow = ""; };
  }, [book, close, prev, next]);

  useEffect(() => { if (bookId) closeRef.current?.focus(); }, [bookId]);

  const addChapter = (name) => {
    const n = book.cities.length;
    addCity(book.id, name);
    setSpread(1 + 2 * n); // saute directement au nouveau chapitre
  };

  const shown = pages.slice(spread * 2, spread * 2 + 2);
  const navBtn = "grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full border-2 border-brass/70 bg-parchment text-ink hover:bg-brass disabled:invisible";

  return (
    <AnimatePresence>
      {book && (
        <motion.div className="fixed inset-0 z-50 grid place-items-center overflow-auto p-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="absolute inset-0 cursor-default bg-night/90 backdrop-blur-sm" onClick={close} aria-label="Close" tabIndex={-1} />
          <button ref={closeRef} onClick={close} aria-label="Close book" className="absolute right-4 top-4 z-10 grid h-[46px] w-[46px] place-items-center rounded-full border-2 border-brass/70 bg-parchment text-ink hover:bg-brass"><X size={20} /></button>

          <div role="dialog" aria-modal="true" aria-label={`${book.name}, a book of ${book.cities.length} chapters`} className="relative flex max-w-full items-center gap-3.5">
            <button className={navBtn} onClick={prev} disabled={spread === 0} aria-label="Previous pages"><ChevronLeft size={22} /></button>

            <div className="flex flex-col items-center gap-3.5">
              {/* Couverture (plum) autour des deux pages */}
              <div style={{ backgroundColor: continentOf(book.continent).dark }} className="zellij rounded-l-lg rounded-r-2xl px-[18px] py-4 shadow-[0_24px_50px_rgba(0,0,0,.6),inset_0_0_0_3px_rgba(217,164,65,.6)]">
                <div className="flex flex-wrap justify-center">
                  {shown.map((p, i) => (
                    <div
                      key={`${spread}-${i}`}
                      className={`turn relative h-[480px] w-[340px] max-w-[calc(100vw-130px)] overflow-hidden px-7 py-[30px] text-sm leading-[1.55] text-ink ${i === 0 ? "bg-gradient-to-r from-[#F2E7CE] to-[#FBF5E6] shadow-[inset_-22px_0_24px_-16px_rgba(60,35,15,.4)]" : "bg-gradient-to-r from-[#FBF5E6] to-[#F2E7CE] shadow-[inset_22px_0_24px_-16px_rgba(60,35,15,.4)]"}`}
                    >
                      <Page page={p} book={book} goTo={setSpread} onAddCity={addChapter} />
                      <div className="absolute inset-x-0 bottom-3.5 text-center text-xs text-[#6B5640]">{spread * 2 + i + 1}</div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm tracking-wider text-parchment">Pages {spread * 2 + 1}–{Math.min(spread * 2 + 2, pages.length)} of {pages.length}</p>
            </div>

            <button className={navBtn} onClick={next} disabled={spread >= last} aria-label="Next pages"><ChevronRight size={22} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
