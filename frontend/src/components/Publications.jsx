import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";

const SCHOLAR = "https://scholar.google.com/citations?hl=en&user=YWFlHL8AAAAJ";

const PUBS = [
  {
    journal: "Nature Materials",
    year: "2022",
    title: "Disentangling water, ion and polymer dynamics in an anion exchange membrane",
    authors: "F. Foglia, Q. Berrod, A. J. Clancy, K. Smith, G. Gebel, V. G. Sakai, M. Appel, et al.",
    tid: "pub-card-nature-materials",
  },
  {
    journal: "Adv. Energy Mater.",
    year: "2020",
    title: "3D carbon materials for efficient oxygen and hydrogen electrocatalysis",
    authors: "A. B. Jorge, R. Jervis, A. P. Periasamy, M. Qiao, J. Feng, L. N. Tran, M. M. Titirici.",
    tid: "pub-card-adv-energy-mater",
  },
  {
    journal: "Carbon",
    year: "2023",
    title: "Lignin: A sustainable precursor for nanostructured carbon materials for supercapacitors",
    authors: "R. Madhu, A. P. Periasamy, P. Schlee, S. Hérou, M. M. Titirici.",
    tid: "pub-card-carbon",
  },
  {
    journal: "Nanoscale",
    year: "2018",
    title: "Facet- and structure-dependent catalytic activity of cuprous oxide/polypyrrole particles towards CO₂ reduction",
    authors: "A. P. Periasamy, R. Ravindranath, S. M. Senthil Kumar, W. P. Wu, T. R. Jian, et al.",
    tid: "pub-card-nanoscale",
  },
  {
    journal: "J. Mater. Chem. A",
    year: "2013",
    title: "Synthesis of copper nanowire decorated reduced graphene oxide for electro-oxidation of methanol",
    authors: "A. P. Periasamy, J. Liu, H. M. Lin, H. T. Chang.",
    tid: "pub-card-jmca",
  },
];

export default function Publications() {
  return (
    <section id="publications" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            eyebrow="Selected Publications"
            title="Peer-reviewed work."
            sub="Research in electrocatalysis, anion exchange membranes, and electrochemical energy systems by Dr. Arun Prakash Periasamy."
          />
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PUBS.map((p, i) => (
            <Reveal key={p.title} delay={0.06 * i} className="h-full">
              <a
                data-testid={p.tid}
                href={SCHOLAR}
                target="_blank"
                rel="noopener noreferrer"
                className="glow-card group flex h-full flex-col rounded-2xl border border-white/10 bg-gradient-to-b from-navy-card/80 to-navy-surface/60 p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full border border-electro-emerald/30 bg-electro-emerald/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                    {p.journal} · {p.year}
                  </span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electro-cyanL" />
                </div>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">{p.title}</h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-500">{p.authors}</p>
              </a>
            </Reveal>
          ))}

          <Reveal delay={0.3} className="h-full">
            <a
              data-testid="pub-card-full-archive"
              href={SCHOLAR}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col items-start justify-between gap-6 rounded-2xl border border-dashed border-electro-cyan/40 bg-electro-cyan/[0.04] p-6 transition-all duration-300 hover:border-electro-cyan/70 hover:bg-electro-cyan/[0.08]"
            >
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-electro-cyan/40 bg-electro-cyan/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-electro-cyanL">
                  <GraduationCap className="h-3.5 w-3.5" /> Full Archive
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-white">Explore all publications & citations</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  Browse the complete, live publication list, citation metrics, and co-author network on Google
                  Scholar.
                </p>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-slate-100 transition group-hover:border-electro-cyan/50">
                Open Scholar Profile <ArrowUpRight className="h-4 w-4" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
