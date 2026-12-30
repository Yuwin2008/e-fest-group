import { motion } from "framer-motion";
import { Reveal, SectionHead, EASE } from "./Reveal";

function Tag({ children }) {
  return (
    <span className="rounded-full border border-electro-cyan/25 bg-electro-cyan/10 px-3 py-1 text-[11px] font-medium text-electro-cyanL">
      {children}
    </span>
  );
}

function CardShell({ children, className = "", tid }) {
  return (
    <article
      data-testid={tid}
      className={`glow-card flex flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-navy-card/80 to-navy-surface/60 p-6 sm:p-8 ${className}`}
    >
      {children}
    </article>
  );
}

/* Pillar 1 visuals — electrolyzer glyph + AEM stability duel */
function VizResearch() {
  return (
    <div className="mt-6 flex items-end justify-center gap-6 rounded-xl border border-white/10 bg-[#040d18]/80 px-4 py-5">
      <svg viewBox="0 0 140 140" width="128" height="128" aria-hidden="true">
        <circle
          cx="70"
          cy="70"
          r="60"
          fill="none"
          stroke="rgba(45,212,191,0.35)"
          strokeWidth="5"
          strokeDasharray="48 16"
          className="spin-slow"
        />
        <rect x="44" y="54" width="52" height="58" rx="6" fill="#0d2a38" stroke="#9eb3bc" strokeWidth="2" />
        <rect x="46" y="72" width="48" height="38" rx="4" fill="rgba(56,189,248,0.28)" />
        <rect x="53" y="34" width="10" height="58" rx="2" fill="#ea580c" />
        <rect x="77" y="34" width="10" height="58" rx="2" fill="#94a3b8" />
        <path d="M58 34 V24 H82 V34" fill="none" stroke="#f5c451" strokeWidth="2.5" className="dash-flow" />
        <text x="58" y="103" fontSize="9" fill="#eef5f7" textAnchor="middle" fontWeight="700">H₂</text>
        <text x="82" y="103" fontSize="9" fill="#eef5f7" textAnchor="middle" fontWeight="700">O₂</text>
        <circle cx="58" cy="88" r="3" fill="#7dd3fc" className="b1" />
        <circle cx="55" cy="84" r="2.2" fill="#bae6fd" className="b2" />
        <circle cx="82" cy="86" r="2.8" fill="#5eead4" className="b3" />
      </svg>

      <svg viewBox="0 0 150 110" width="150" height="110" aria-hidden="true">
        <line x1="16" y1="8" x2="16" y2="82" stroke="#334155" strokeWidth="1.5" />
        <line x1="16" y1="82" x2="144" y2="82" stroke="#334155" strokeWidth="1.5" />
        <path d="M16 22 C 46 24, 88 26, 142 28" stroke="#10B981" strokeWidth="2.5" fill="none" className="dash-flow" />
        <path d="M16 24 C 46 38, 86 62, 140 78" stroke="#f87171" strokeWidth="2" fill="none" strokeDasharray="3 4" opacity="0.7" />
        <text x="34" y="18" fontSize="7.5" fill="#10B981" fontWeight="700">AEM (stable)</text>
        <text x="66" y="46" fontSize="7.5" fill="#f87171">unstable ref.</text>
        <text x="80" y="97" fontSize="7" fill="#64748B" textAnchor="middle">stability vs. time · alkaline</text>
        <text x="80" y="107" fontSize="7" fill="#64748B" textAnchor="middle">membrane durability monitoring</text>
      </svg>
    </div>
  );
}

/* Pillar 2 visuals — electrolyte pulse + porosity matrix */
const POROSITY = [
  { d: "0D", label: "Nanoparticles", w: "42%" },
  { d: "1D", label: "Nanowires", w: "58%" },
  { d: "2D", label: "Graphene sheets", w: "74%" },
  { d: "3D", label: "Porous aerogels", w: "92%" },
];

function VizExpertise() {
  return (
    <div className="mt-6 flex flex-col gap-4 rounded-xl border border-white/10 bg-[#040d18]/80 px-4 py-5">
      <svg viewBox="0 0 240 96" width="100%" aria-hidden="true">
        <circle cx="120" cy="48" r="40" fill="none" stroke="rgba(56,189,248,0.28)" strokeWidth="1.5" strokeDasharray="5 5" className="spin-slow-rev" />
        <circle cx="120" cy="48" r="21" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" strokeWidth="2" className="pulse-node" />
        <text x="120" y="51" fontSize="8.5" fill="#eef5f7" textAnchor="middle" fontWeight="700">electrolyte</text>
        <text x="34" y="22" fontSize="7.5" fill="#9eb3bc" textAnchor="middle">Catalyst-support</text>
        <text x="34" y="31" fontSize="7.5" fill="#2dd4bf" textAnchor="middle">interactions</text>
        <text x="206" y="22" fontSize="7.5" fill="#9eb3bc" textAnchor="middle">Surface</text>
        <text x="206" y="31" fontSize="7.5" fill="#f5c451" textAnchor="middle">restructuring</text>
        <text x="34" y="72" fontSize="7.5" fill="#9eb3bc" textAnchor="middle">Catalyst-support</text>
        <text x="34" y="81" fontSize="7.5" fill="#f87171" textAnchor="middle">degradation</text>
        <text x="206" y="72" fontSize="7.5" fill="#9eb3bc" textAnchor="middle">Catalyst-support</text>
        <text x="206" y="81" fontSize="7.5" fill="#38bdf8" textAnchor="middle">wettability</text>
      </svg>
      <div className="flex flex-col gap-2.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">Porosity vs. Mass Transfer</p>
        {POROSITY.map((p, i) => (
          <div key={p.d} className="flex items-center gap-3">
            <span className="w-14 shrink-0 font-mono text-[11px] text-electro-cyanL">{p.d}</span>
            <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: p.w }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.14, ease: EASE }}
                className="h-full rounded-full bg-gradient-to-r from-electro-cyan/70 to-electro-emerald/80"
              />
            </div>
            <span className="w-28 shrink-0 text-right text-[11px] text-slate-500">{p.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* Pillar 3 visual — eco cycle triangle */
function VizApproach() {
  return (
    <div className="flex items-center justify-center rounded-xl border border-white/10 bg-[#040d18]/80 px-4 py-5">
      <svg viewBox="0 0 220 158" width="240" aria-hidden="true">
        <polygon
          points="110,34 52,116 168,116"
          fill="rgba(74,222,128,0.08)"
          stroke="#4ade80"
          strokeWidth="2"
          className="dash-flow"
        />
        <circle cx="110" cy="36" r="19" fill="#122620" stroke="#4ade80" strokeWidth="2" className="pulse-node" />
        <path d="M111 27 l-6.5 9.5 h4.2 l-2 8 7.6 -10 h-4.2 z" fill="#4ade80" />
        <text x="110" y="14" fontSize="8.5" fill="#4ade80" textAnchor="middle" fontWeight="700">ECO POWER</text>

        <circle cx="52" cy="116" r="19" fill="#292212" stroke="#f5c451" strokeWidth="2" className="pulse-node" style={{ animationDelay: "0.6s" }} />
        <circle cx="52" cy="116" r="7" fill="none" stroke="#f5c451" strokeWidth="1.6" />
        <circle cx="52" cy="116" r="2.4" fill="#f5c451" />
        <line x1="52" y1="104" x2="52" y2="107.5" stroke="#f5c451" strokeWidth="1.4" />
        <line x1="52" y1="124.5" x2="52" y2="128" stroke="#f5c451" strokeWidth="1.4" />
        <line x1="40" y1="116" x2="43.5" y2="116" stroke="#f5c451" strokeWidth="1.4" />
        <line x1="60.5" y1="116" x2="64" y2="116" stroke="#f5c451" strokeWidth="1.4" />
        <text x="52" y="146" fontSize="8.5" fill="#f5c451" textAnchor="middle" fontWeight="700">ECO ENERGY</text>

        <circle cx="168" cy="116" r="19" fill="#102530" stroke="#38bdf8" strokeWidth="2" className="pulse-node" style={{ animationDelay: "1.2s" }} />
        <path d="M168 107 c 5 6.4, 7.6 9.6, 5.6 13.4 a 6.4 6.4 0 1 1 -11.2 0 c -2 -3.8, 0.6 -7, 5.6 -13.4 z" fill="#38bdf8" />
        <text x="168" y="146" fontSize="8.5" fill="#38bdf8" textAnchor="middle" fontWeight="700">ECO FUELS</text>

        <circle cx="110" cy="88" r="15" fill="rgba(45,212,191,0.2)" stroke="#2dd4bf" strokeWidth="1.5" />
        <text x="110" y="92" fontSize="10" fill="#eef5f7" textAnchor="middle" fontWeight="800">E-F</text>
      </svg>
    </div>
  );
}

export default function ResearchPillars() {
  return (
    <section id="research" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="Research"
          title="Core pillars & live visualizations."
          sub="Fundamental chemistry unlocking modular green energy conversion — animated replicas of the group's water electrolyzer, AEM stability, electrolyte interface, porosity, and eco-fuel cycle diagrams."
        />

        <div className="grid gap-5 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0}>
            <CardShell tid="research-card-our-research" className="h-full">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electro-goldL">01 · High-Performance Materials</p>
              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">Our Research</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                Clean energy, power, and sustainable fuels via high-performance energy materials integrated with
                alkali-stable anion exchange membranes (AEM) in water electrolyzers.
              </p>
              <VizResearch />
              <div className="mt-6 flex flex-wrap gap-2">
                <Tag>Electrolyzers</Tag>
                <Tag>AEM Stability</Tag>
              </div>
            </CardShell>
          </Reveal>

          <Reveal className="lg:col-span-5" delay={0.1}>
            <CardShell tid="research-card-our-expertise" className="h-full">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electro-cyanL">02 · Surface & Transport</p>
              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">Our Expertise</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                Electrocatalysts, active surface engineering, triple-phase mass transfer, and ion transport across
                alkaline electrolytes and nanostructured porous architectures.
              </p>
              <VizExpertise />
              <div className="mt-6 flex flex-wrap gap-2">
                <Tag>Alkaline Electrolyte</Tag>
                <Tag>Mass Transfer</Tag>
              </div>
            </CardShell>
          </Reveal>

          <Reveal className="lg:col-span-12" delay={0.05}>
            <CardShell tid="research-card-our-approach" className="lg:flex-row lg:items-center lg:gap-10">
              <div className="lg:max-w-md">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-electro-emerald">03 · Structure → Property</p>
                <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">Our Approach</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400 sm:text-base">
                  Controlling structure–property relationships — porosity and electrochemically accessible surface
                  area — to optimize sustainable eco energy, power, and fuels production.
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Tag>Porosity Control</Tag>
                  <Tag>Greener Tech</Tag>
                </div>
              </div>
              <div className="mt-6 flex-1 lg:mt-0">
                <VizApproach />
              </div>
            </CardShell>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
