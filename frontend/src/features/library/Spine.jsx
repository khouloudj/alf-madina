// Dos de livre posé sur l'étagère: "bientôt" (décor) ou vrai livre cliquable.
const PALETTE = [
  ["#1F2A44", "#34426A"],
  ["#7A3E2B", "#B8654A"],
  ["#5A3D27", "#8A5E3B"],
  ["#1E4E4B", "#2C6E6A"],
  ["#4A2E4F", "#6B4570"],
];
const SIZES = [[46, 230], [54, 250], [42, 215], [50, 245], [44, 225], [58, 255]];

export default function Spine({ name, index = 0, tilt = 0 }) {
  const [from, to] = PALETTE[index % PALETTE.length];
  const [w, h] = SIZES[index % SIZES.length];
  const size = name.length > 22 ? "text-[11px]" : name.length > 16 ? "text-[13px]" : "text-[15px]";
  return (
    <div
      className={`spine relative flex shrink-0 items-center justify-center rounded-t-[3px] font-display font-bold tracking-[.06em] text-[#E9CF93] ${size}`}
      style={{
        width: w, height: h, background: `linear-gradient(90deg, ${from}, ${to} 60%, ${from})`,
        transform: tilt ? `rotate(${tilt}deg)` : undefined, transformOrigin: "bottom left", marginRight: tilt ? 20 : undefined,
      }}
      aria-hidden
    >
      <span className="max-h-[calc(100%-44px)] overflow-hidden [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">{name}</span>
    </div>
  );
}
