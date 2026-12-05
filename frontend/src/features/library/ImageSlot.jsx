import { useRef, useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import { setCityImage } from "@/services/local-additions";
import { fileToDataUrl } from "./imageUpload";

/** Emplacement photo: vide = bouton "Add a photo", rempli = image + boutons Change / Remove. */
export default function ImageSlot({ cityId, slot, src, alt, className = "" }) {
  const inputRef = useRef(null);
  const [error, setError] = useState("");

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // permet de rechoisir le même fichier
    if (!file) return;
    setError("");
    try {
      const url = await fileToDataUrl(file);
      if (!setCityImage(cityId, slot, url)) setError("Not enough browser storage. Try a smaller photo.");
    } catch {
      setError("This file is not a readable image.");
    }
  };

  const input = <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={onFile} tabIndex={-1} />;
  const small = "inline-flex min-h-[32px] items-center gap-1 rounded-full bg-night/80 px-3 text-xs font-semibold text-parchment hover:bg-night";

  return (
    <div className={className}>
      {src ? (
        <div className="relative h-full w-full">
          <img src={src} alt={alt} className="h-full w-full object-cover" />
          <div className="absolute bottom-1.5 right-1.5 flex gap-1.5">
            <button type="button" className={small} onClick={() => inputRef.current?.click()} aria-label={`Change photo, ${alt}`}><ImagePlus size={13} /> Change</button>
            <button type="button" className={small} onClick={() => setCityImage(cityId, slot, null)} aria-label={`Remove photo, ${alt}`}><Trash2 size={13} /></button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => inputRef.current?.click()} className="grid h-full w-full place-items-center border-2 border-dashed border-[#8A6A4A] text-sm font-semibold text-ink hover:bg-black/5">
          <span className="flex flex-col items-center gap-1"><ImagePlus size={22} /> + Add a photo</span>
        </button>
      )}
      {input}
      {error && <p role="alert" className="mt-1 text-xs text-[#B8654A]">{error}</p>}
    </div>
  );
}
