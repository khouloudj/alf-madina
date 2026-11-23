import { ArrowRight } from "lucide-react";

/* Fond: public/images/hero-plate.jpg (1672 x 941), l'image du mockup SANS texte.
   Le texte est du vrai HTML placé dessus. Sur desktop il est positionné en % / cqw (unités relatives
   à la largeur du bloc), donc il garde la même mise en page à toutes les largeurs.
   Sur mobile, l'image est recadrée sur l'arche (centre) et le texte passe dessous. */
const cq = (n) => `${n}cqw`;
const gold = { background: "linear-gradient(180deg,#F3D68E,#B98A3E)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" };
const FADE = "linear-gradient(to bottom, black 66%, transparent)";
const plate = { backgroundImage: "url(/images/hero-plate.jpg)", backgroundSize: "100% auto", backgroundRepeat: "no-repeat", backgroundPosition: "top", maskImage: FADE, WebkitMaskImage: FADE };

const Divider = ({ w }) => (
  <div className="flex items-center justify-center gap-[0.6cqw] text-brass" style={{ width: w }} aria-hidden>
    <span className="h-px flex-1 bg-brass/60" />◆<span className="h-px flex-1 bg-brass/60" />
  </div>
);

function Desktop() {
  return (
    <div className="relative hidden aspect-[1672/780] w-full md:block [container-type:inline-size]">
      <div className="absolute inset-0" style={plate} aria-hidden />
      <p className="absolute -translate-x-1/2 font-arabic text-brass" style={{ left: "50.1%", top: "13.9%", fontSize: cq(2.7) }}>ألف مدينة ومدينة</p>
      <h1 className="absolute -translate-x-1/2 whitespace-nowrap text-center font-display font-medium uppercase" style={{ ...gold, left: "51.3%", top: "22.3%", fontSize: cq(4), lineHeight: 1, letterSpacing: "0.09em" }}>
        A Thousand<br />and One Cities
      </h1>
      <div className="absolute -translate-x-1/2" style={{ left: "50.9%", top: "39.4%" }}><Divider w={cq(12.9)} /></div>
      <p className="absolute -translate-x-1/2 whitespace-nowrap font-display" style={{ left: "50.8%", top: "42.6%", fontSize: cq(1.5) }}>Every city has a story worth discovering.</p>
      <a href="#library" className="absolute flex items-center justify-center rounded-full border border-brass bg-brass/20 font-display text-brass shadow-[0_0_24px_rgba(217,164,65,.35)] hover:bg-brass/30"
        style={{ left: "39.2%", top: "50.1%", width: cq(12.7), height: cq(3.1), gap: cq(0.7), fontSize: cq(1.15) }}>
        Explore the Cities <ArrowRight style={{ width: cq(1.1), height: cq(1.1) }} />
      </a>
    </div>
  );
}

function Mobile() {
  return (
    <div className="overflow-hidden pt-[72px] md:hidden">
      {/* image élargie à 135% et centrée: l'arche reste entière */}
      <div className="relative -ml-[17.5%] aspect-[1672/780] w-[135%] [container-type:inline-size]">
        <div className="absolute inset-0" style={plate} aria-hidden />
        <p className="absolute -translate-x-1/2 font-arabic text-brass" style={{ left: "50.1%", top: "13%", fontSize: cq(5) }}>ألف مدينة ومدينة</p>
      </div>
      <div className="relative -mt-8 flex flex-col items-center px-6 pb-14 text-center">
        <h1 className="font-display font-medium uppercase leading-[1.02] tracking-[0.08em]" style={{ ...gold, fontSize: "clamp(2.3rem, 11vw, 3.4rem)" }}>A Thousand<br />and One<br />Cities</h1>
        <div className="my-4"><Divider w="9rem" /></div>
        <p className="font-display text-xl italic">Every city has a story worth discovering.</p>
        <a href="#library" className="mt-6 flex min-h-[48px] items-center gap-3 rounded-full border border-brass bg-brass/20 px-8 font-display text-lg text-brass shadow-[0_0_24px_rgba(217,164,65,.35)]">Explore the Cities <ArrowRight size={18} /></a>
      </div>
    </div>
  );
}

export default function Hero() {
  return <section id="top" className="relative bg-night"><Desktop /><Mobile /></section>;
}
