import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { LogoMark, scrollToHash } from "./LogoMark";

const LINKS = [
  { name: "Interface", href: "#interface", tid: "nav-link-interface" },
  { name: "AEM Cell", href: "#aem-cell", tid: "nav-link-aem" },
  { name: "Research", href: "#research", tid: "nav-link-research" },
  { name: "Team", href: "#team", tid: "nav-link-team" },
  { name: "Publications", href: "#publications", tid: "nav-link-publications" },
  { name: "Contact", href: "#contact", tid: "nav-link-contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const go = (e, href) => {
    e.preventDefault();
    setOpen(false);
    scrollToHash(href);
  };

  return (
    <>
      <div
        data-testid="top-affiliation-banner"
        className="relative z-30 border-b border-electro-cyan/25 bg-gradient-to-r from-[#041626] via-[#072a3d] to-[#041626] px-4 py-2 text-center font-mono text-[11px] tracking-[0.08em] text-cyan-200 sm:text-xs"
      >
        <strong className="font-semibold text-white">Dr. ARUN PRAKASH</strong>
        <span className="mx-2 opacity-50">·</span>Research Assistant Professor
        <span className="mx-2 opacity-50">·</span>Dept. Of Chemistry, SRMIST
      </div>

      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#030712]/75 backdrop-blur-xl">
        <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between gap-4 px-6">
          <a href="#" data-testid="nav-brand" onClick={(e) => go(e, "#")} className="shrink-0">
            <LogoMark />
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                data-testid={l.tid}
                onClick={(e) => go(e, l.href)}
                className="group relative text-sm text-slate-400 transition-colors duration-200 hover:text-white"
              >
                {l.name}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gradient-to-r from-electro-cyan to-electro-emerald transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#interface"
              data-testid="nav-cta-explore-lab"
              onClick={(e) => go(e, "#interface")}
              className="hidden items-center gap-1.5 rounded-full bg-gradient-to-r from-electro-cyan to-electro-emerald px-4 py-2 text-sm font-semibold text-deep transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(6,182,212,0.45)] sm:inline-flex"
            >
              Explore Lab <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              data-testid="nav-mobile-toggle"
              aria-label="Toggle menu"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-slate-200 transition hover:border-electro-cyan/50 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/5 bg-[#030712]/95 backdrop-blur-xl lg:hidden"
            >
              <div className="flex flex-col gap-1 px-6 py-4">
                {LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    data-testid={l.tid}
                    onClick={(e) => go(e, l.href)}
                    className="rounded-lg px-3 py-2.5 text-sm text-slate-300 transition hover:bg-white/5 hover:text-white"
                  >
                    {l.name}
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
