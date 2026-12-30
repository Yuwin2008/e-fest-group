import { useState } from "react";
import { GraduationCap, Linkedin } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";

const SCHOLAR = "https://scholar.google.com/citations?hl=en&user=YWFlHL8AAAAJ";
const LINKEDIN = "https://www.linkedin.com/in/arun-prakash-periasamy-10a32985/";

const STUDENTS = [
  { name: "Abilash S", initials: "AS", img: "/images/abhilash-s.png", tid: "team-card-phd-abilash" },
  { name: "Devadharshini A", initials: "DA", img: "/images/da.png", tid: "team-card-phd-devadharshini" },
  { name: "Subiksha R", initials: "SR", img: "/images/s.png", tid: "team-card-phd-subiksha" },
  { name: "Vignesh V", initials: "VV", img: "/images/vv.png", tid: "team-card-phd-vignesh" },
];

function Avatar({ img, initials, gold = false, size = "h-24 w-24", text = "text-2xl" }) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative ${size} shrink-0`}>
      <div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-br blur-md opacity-50 ${
          gold ? "from-electro-gold/60 via-electro-cyan/30 to-transparent" : "from-electro-cyan/50 to-electro-emerald/30"
        }`}
      />
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-navy-card">
        {img && (
          <img
            src={img}
            alt={initials}
            onLoad={() => setLoaded(true)}
            onError={() => setLoaded(false)}
            className={`h-full w-full object-cover ${loaded ? "block" : "hidden"}`}
          />
        )}
        {!loaded && (
          <span className={`font-display font-bold tracking-wide text-electro-cyanL ${text}`}>{initials}</span>
        )}
      </div>
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="People"
          title="Our team."
          sub="E-Fest Research Group · Dept. of Chemistry, SRMIST — doctoral researchers driving electrochemistry forward."
        />

        <Reveal>
          <article
            data-testid="team-card-lead-arun-prakash"
            className="glow-card flex flex-col items-start gap-6 rounded-2xl border border-electro-gold/25 bg-gradient-to-r from-navy-card/90 to-navy-surface/60 p-6 sm:flex-row sm:items-center sm:p-8"
          >
            <Avatar img="/images/arun-mama.png" initials="AP" gold size="h-28 w-28" text="text-3xl" />
            <div className="flex-1">
              <span className="inline-block rounded-full border border-electro-gold/40 bg-electro-gold/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-electro-goldL">
                Team Lead
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-white">Dr. Arun Prakash P</h3>
              <p className="mt-1 text-sm text-slate-400">
                Research Assistant Professor · Dept. of Chemistry, SRMIST
              </p>
            </div>
            <div className="flex gap-3">
              <a
                data-testid="team-lead-scholar-link"
                href={SCHOLAR}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Scholar profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:border-electro-cyan/60 hover:text-electro-cyanL"
              >
                <GraduationCap className="h-5 w-5" />
              </a>
              <a
                data-testid="team-lead-linkedin-link"
                href={LINKEDIN}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:border-electro-cyan/60 hover:text-electro-cyanL"
              >
                <Linkedin className="h-4 w-4" />
              </a>
            </div>
          </article>
        </Reveal>

        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STUDENTS.map((s, i) => (
            <Reveal key={s.name} delay={0.08 * i}>
              <article
                data-testid={s.tid}
                className="glow-card flex h-full flex-col items-center rounded-2xl border border-white/10 bg-gradient-to-b from-navy-card/80 to-navy-surface/60 p-6 text-center"
              >
                <Avatar img={s.img} initials={s.initials} size="h-24 w-24" />
                <h3 className="mt-4 font-display text-lg font-bold text-white">{s.name}</h3>
                <p className="mt-1 text-xs font-medium tracking-wide text-electro-cyanL">PhD Student</p>
                <p className="mt-0.5 text-[11px] text-slate-500">Dept. of Chemistry, SRMIST</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
