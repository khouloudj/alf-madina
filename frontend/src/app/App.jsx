import { LibraryProvider } from "@/features/library/LibraryContext";
import LibraryBrowser from "@/features/library/LibraryBrowser";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/features/hero/Hero";
import Contribute from "@/features/sections/Contribute";

export default function App() {
  return (
    <LibraryProvider>
      <Navbar />
      <main>
        <Hero />
        <section id="library" className="relative z-10 mx-auto -mt-6 max-w-6xl px-6 pb-20 md:-mt-[7vw]">
          <h2 className="mb-8 font-display text-4xl md:text-5xl">Enter the library</h2>
          <LibraryBrowser />
        </section>
        <Contribute />
      </main>
      <Footer />
    </LibraryProvider>
  );
}
