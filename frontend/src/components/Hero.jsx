import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Hero3D from "./Hero3D";
import { MaskedLines, Reveal, EASE } from "./Reveal";

const SCHOLAR = "https://scholar.google.com/citations?hl=en&user=YWFlHL8AAAAJ";

const LEGEND = [
  { c: "#38BDF8", t: "H₂ at cathode" },
  { c: "#FBBF24", t: "OH⁻ across AEM" },
  { c: "#34D399", t: "O₂ at anode" },
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const yCanvas = useTransform(scrollYProgress, [0, 1], [0, 70]);

  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden">
      <motion.div style={{ y: yCanvas }} className="absolute -inset-x-8 -top-8 -bottom-28">
        <Hero3D />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-deep via-deep/55 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-deep to-transparent" />

      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pb-24 pt-16"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-electro-cyan/30 bg-electro-cyan/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-electro-cyanL sm:text-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-electro-cyan opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-electro-cyanL" />
          </span>
          Energy to Fuels Electrosynthesis
        </motion.p>

        <h1 className="font-display font-extrabold leading-[1.04] tracking-tight text-white">
          <MaskedLines
            mode="load"
            delay={0.25}
            stagger={0.12}
            className="text-[clamp(2.35rem,5vw,4.1rem)]"
            lines={[
              "Harnessing sustainable",
              "fuels at the",
              <span key="grad" className="text-grad">
                electrochemical interface.
              </span>,
            ]}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75, ease: EASE }}
          className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          We investigate mass transfer at the solid–liquid–gas interface and engineer high-performance energy
          materials for clean power, hydrogen, oxygen, and eco-friendly fuels.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9, ease: EASE }}
          className="mt-8 flex flex-wrap items-center gap-4"
        >
          <a
            data-testid="hero-btn-scholar"
            href={SCHOLAR}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-electro-cyan to-electro-emerald px-6 py-3 font-semibold text-deep shadow-[0_0_30px_rgba(6,182,212,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_52px_rgba(6,182,212,0.55)]"
          >
            Explore Published Articles
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
          <a
            data-testid="hero-btn-contact"
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              window.__lenis ? window.__lenis.scrollTo("#contact", { offset: -80, duration: 1.4 }) : document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-slate-100 backdrop-blur transition-all duration-300 hover:border-electro-cyan/50 hover:bg-white/10"
          >
            Get in Touch
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.05, ease: EASE }}
          className="mt-10"
        >
          <div
            data-testid="pi-summary-card"
            className="glass inline-flex items-center gap-4 rounded-2xl px-5 py-4"
          >
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-br from-electro-cyan/50 to-electro-emerald/40 blur-sm" />
              <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-navy-card font-display text-sm font-bold tracking-wide text-electro-cyanL">
                AP
              </div>
            </div>
            <div>
              <p className="font-semibold text-white">Dr. Arun Prakash P</p>
              <p className="text-sm text-slate-400">
                Research Assistant Professor · Dept. of Chemistry, SRMIST
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <div className="absolute bottom-24 right-8 z-10 hidden flex-col gap-2.5 lg:flex">
        {LEGEND.map((l, i) => (
          <Reveal key={l.t} delay={1.2 + i * 0.15} y={12} className="origin-right">
            <div className="glass flex items-center gap-2.5 rounded-full px-4 py-2 text-xs text-slate-300">
              <span className="h-2 w-2 rounded-full" style={{ background: l.c, boxShadow: `0 0 10px ${l.c}` }} />
              {l.t}
            </div>
          </Reveal>
        ))}
      </div>

      <div className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[10px] tracking-[0.3em] text-slate-500">SCROLL</span>
        <span className="scroll-cue block h-10 w-px bg-gradient-to-b from-electro-cyan to-transparent" />
      </div>
    </section>
  );
}
