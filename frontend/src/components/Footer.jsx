import { ArrowUp } from "lucide-react";
import { LogoMark } from "./LogoMark";

export default function Footer() {
  const toTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0, { duration: 1.6 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="mt-8 border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6">
        <div className="flex items-center gap-4">
          <LogoMark className="h-8 w-8" withText={false} />
          <span className="text-sm text-slate-500">
            E-Fest Group · Dept. of Chemistry, SRMIST
            <span className="mx-2 opacity-40">·</span>
            Energy to Fuels Electrosynthesis
          </span>
        </div>
        <button
          data-testid="footer-back-to-top"
          onClick={toTop}
          className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm text-slate-300 transition hover:border-electro-cyan/50 hover:text-white"
        >
          Back to top
          <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
