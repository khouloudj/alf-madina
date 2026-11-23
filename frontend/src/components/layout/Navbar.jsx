import { useState } from "react";
import { Menu, Sparkles, X } from "lucide-react";
import { useLibrary } from "@/features/library/LibraryContext";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useScrolled } from "@/hooks/useScrolled";

const LINKS = [["Home", "top"], ["Explore", "library"], ["How it works", "how"], ["About", "about"]];
const IDS = LINKS.map(([, id]) => id);

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { surprise } = useLibrary();
  const active = useActiveSection(IDS);
  const scrolled = useScrolled();
  const cls = (id) => `border-b pb-1 hover:text-brass ${active === id ? "border-brass text-brass" : "border-transparent"}`;

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? "border-b border-brass/20 bg-night/90 backdrop-blur" : "bg-gradient-to-b from-night/80 to-transparent"}`}>
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="#top" className="flex items-center gap-3" aria-label="A Thousand and One Cities, home">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-parchment shadow-[0_0_0_2px_rgba(217,164,65,.8)]"><img src="/images/logo.png" alt="" className="h-8 w-auto" /></span>
          <span className="hidden border-l border-brass/40 pl-3 font-display text-base leading-tight tracking-wide text-brass sm:block">A THOUSAND<br />AND ONE CITIES</span>
        </a>
        <nav className="hidden gap-9 md:flex" aria-label="Main">{LINKS.map(([t, id]) => <a key={id} href={`#${id}`} className={cls(id)}>{t}</a>)}</nav>
        <div className="flex items-center gap-2">
          <button onClick={surprise} className="flex min-h-[44px] items-center gap-2 rounded-full border border-brass px-5 text-brass hover:bg-brass/10">Surprise Me <Sparkles size={16} /></button>
          <button className="grid min-h-[44px] min-w-[44px] place-items-center md:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && <nav className="flex flex-col border-t border-brass/20 px-5 pb-3 md:hidden" aria-label="Mobile">
        {LINKS.map(([t, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="min-h-[44px] py-3 hover:text-brass">{t}</a>)}</nav>}
    </header>
  );
}
