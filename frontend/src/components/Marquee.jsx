import Marquee from "react-fast-marquee";

const ITEMS = [
  "Anion Exchange Membrane Electrolysis (AEM)",
  "Triple Phase Boundary Mass Transfer",
  "Green Hydrogen Generation",
  "Alkaline Water Electrolyzers",
  "Nanostructured Porous Carbons",
  "CO₂ Reduction Electrocatalysis",
];

export default function EditorialMarquee() {
  return (
    <div className="overflow-hidden border-y border-white/5 bg-white/[0.02] py-6">
      <Marquee speed={34} gradient gradientColor="#030712" gradientWidth={140}>
        {ITEMS.map((t, i) => (
          <span key={i} className="mx-7 flex items-center gap-7">
            <span className="whitespace-nowrap font-display text-xl font-bold uppercase tracking-tight text-white/15 sm:text-2xl">
              {t}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-electro-cyan/40" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
