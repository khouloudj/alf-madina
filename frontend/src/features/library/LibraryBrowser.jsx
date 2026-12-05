import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { useShelves } from "@/hooks/useShelves";
import { useDebounce } from "@/hooks/useDebounce";
import { Skeleton, ErrorState } from "@/components/ui";
import { useLibrary } from "./LibraryContext";
import { addCountry } from "@/services/local-additions";
import Shelf from "./Shelf";
import AddCountryDialog from "./AddCountryDialog";

/** La bibliothèque: recherche, filtre par continent, étagères défilables. */
export default function LibraryBrowser() {
  const { data, isLoading, isError, refetch } = useShelves();
  const [query, setQuery] = useState("");
  const [continent, setContinent] = useState("all");
  const [adding, setAdding] = useState(false);
  const { open } = useLibrary();
  const q = useDebounce(query, 200).trim().toLowerCase();

  const shelves = useMemo(() => (data ?? [])
    .filter((s) => continent === "all" || s.slug === continent)
    .map((s) => ({ ...s, books: q ? s.books.filter((b) => [b.name, b.nameAr].some((n) => n?.toLowerCase().includes(q))) : s.books }))
    .filter((s) => !q || s.books.length), [data, q, continent]);

  const countries = data?.reduce((n, s) => n + s.books.length, 0) ?? 0;
  const cities = data?.reduce((n, s) => n + s.books.reduce((m, b) => m + b.chapters, 0), 0) ?? 0;
  const chip = (on) => `min-h-[40px] shrink-0 rounded-full border px-5 text-sm ${on ? "border-brass bg-brass text-night" : "border-brass/40 hover:border-brass"}`;

  if (isError) return <ErrorState onRetry={refetch} />;
  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar flex gap-2 overflow-x-auto" role="group" aria-label="Filter by continent">
          <button className={chip(continent === "all")} onClick={() => setContinent("all")}>All</button>
          {data?.map((s) => <button key={s.id} className={chip(continent === s.slug)} onClick={() => setContinent(s.slug)}>{s.name}</button>)}
        </div>
        <label className="relative block md:w-72">
          <span className="sr-only">Search the library</span>
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-brass" />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search a country…" type="search"
            className="min-h-[44px] w-full rounded-full border border-brass/40 bg-black/20 pl-11 pr-4 placeholder:text-parchment/50 focus:border-brass" />
        </label>
      </div>
      {data && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-parchment/70">{countries} {countries === 1 ? "country" : "countries"} · {cities} {cities === 1 ? "city" : "cities"} and growing</p>
          <button onClick={() => setAdding(true)} className="min-h-[44px] rounded-full bg-brass px-6 font-semibold text-night hover:brightness-110">+ Add a country</button>
        </div>
      )}
      {adding && data && (
        <AddCountryDialog
          shelves={data}
          defaultShelf={continent === "all" ? undefined : continent}
          onClose={() => setAdding(false)}
          onAdd={(shelfSlug, name) => {
            const id = addCountry(shelfSlug, name);
            setAdding(false); setQuery(""); setContinent("all");
            open(id); // le nouveau livre s'ouvre pour qu'on y ajoute des chapitres
          }}
        />
      )}

      {isLoading && <><Skeleton className="mb-8 h-72 w-full" /><Skeleton className="h-72 w-full" /></>}
      {shelves.map((s) => <Shelf key={s.id} shelf={s} showSoon={!q} />)}
      {data && shelves.length === 0 && <p className="py-16 text-center font-display text-xl italic">No book matches “{query}”.</p>}
    </div>
  );
}
