import { useCallback, useEffect, useRef, useState } from "react";

/** Rangée défilable avec flèches: sait s'il reste du contenu à gauche / à droite. */
export function useScrollRow(deps = []) {
  const ref = useRef(null);
  const [edge, setEdge] = useState({ canLeft: false, canRight: false });

  const update = useCallback(() => {
    const el = ref.current;
    if (el) setEdge({ canLeft: el.scrollLeft > 4, canRight: el.scrollLeft + el.clientWidth < el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    const el = ref.current;
    el?.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { el?.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, [update, ...deps]); // eslint-disable-line react-hooks/exhaustive-deps

  const scrollBy = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return { ref, ...edge, scrollBy };
}
