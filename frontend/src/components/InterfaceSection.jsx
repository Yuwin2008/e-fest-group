import { useEffect, useRef, useState } from "react";
import { Pause, Play, Waves } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";

export default function InterfaceSection() {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [flux, setFlux] = useState(1);
  const [sites, setSites] = useState(true);
  const params = useRef({ playing: true, flux: 1, sites: true });
  params.current = { playing, flux, sites };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const DPR = Math.min(window.devicePixelRatio, 2);
    let raf = 0;
    let t = 0;
    let visible = true;

    const bubbles = Array.from({ length: 26 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 3.5 + Math.random() * 13,
      v: 0.002 + Math.random() * 0.004,
    }));

    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { threshold: 0.02 });
    io.observe(canvas);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      const rect = canvas.getBoundingClientRect();
      if (!rect.width) return;
      if (canvas.width !== Math.round(rect.width * DPR)) {
        canvas.width = Math.round(rect.width * DPR);
        canvas.height = Math.round(rect.height * DPR);
      }
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      if (!visible || !params.current.playing) return;
      const W = rect.width;
      const H = rect.height;
      t += 0.025 * params.current.flux;
      ctx.clearRect(0, 0, W, H);

      const grad = ctx.createLinearGradient(0, 0, W, H);
      grad.addColorStop(0, "#0b2535");
      grad.addColorStop(0.5, "#0f3648");
      grad.addColorStop(1, "#091a24");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.font = "600 10px 'JetBrains Mono', monospace";
      ctx.fillStyle = "rgba(148, 163, 184, 0.55)";
      const wide = W > 700;
      ctx.textAlign = "left";
      ctx.fillText(wide ? "LIQUID · ELECTROLYTE" : "LIQUID", 18, 74);
      ctx.textAlign = "center";
      ctx.fillText(wide ? "SOLID · CATALYST LATTICE" : "SOLID", W * 0.5, 74);
      ctx.textAlign = "right";
      ctx.fillText(wide ? "GAS · EVOLUTION" : "GAS", W - 18, 74);

      // faint zone separators
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 8]);
      [W * 0.335, W * 0.665].forEach((x) => {
        ctx.beginPath();
        ctx.moveTo(x, 34);
        ctx.lineTo(x, H - 20);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // ---- LEFT: liquid ripples ----
      const lx = W * 0.19;
      const ly = H * 0.5;
      for (let i = 0; i < 5; i++) {
        const phase = (t * 0.7 + i * 0.22) % 1;
        ctx.beginPath();
        ctx.arc(lx, ly, 14 + phase * Math.min(W * 0.16, 80), 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - phase) * 0.6})`;
        ctx.lineWidth = 2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(lx, ly, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(186, 230, 253, 0.85)";
      ctx.shadowColor = "rgba(56, 189, 248, 0.9)";
      ctx.shadowBlur = 16;
      ctx.fill();
      ctx.shadowBlur = 0;

      // ---- CENTER: nanoparticle diamond lattice ----
      const cx = W * 0.5;
      const cy = H * 0.52;
      const cols = 6;
      const step = Math.min(W * 0.028, 22);
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(Math.PI / 4);
      for (let i = -cols / 2; i <= cols / 2; i++) {
        for (let j = -cols / 2; j <= cols / 2; j++) {
          const pulse = 1 + 0.22 * Math.sin(t * 2 + (i + j) * 0.55);
          const dist = Math.hypot(i, j);
          const r = Math.max(1.7, (5.1 - dist * 0.65) * pulse);
          const isActive = params.current.sites && (i + j) % 3 === 0 && dist < 4;
          ctx.beginPath();
          ctx.arc(i * step, j * step, r, 0, Math.PI * 2);
          if (isActive) {
            ctx.shadowColor = "rgba(245, 196, 81, 0.95)";
            ctx.shadowBlur = 12 + 6 * Math.sin(t * 3 + i + j);
            ctx.fillStyle = "rgba(251, 191, 36, 0.95)";
          } else {
            ctx.shadowBlur = 0;
            ctx.fillStyle = (i + j) % 2 === 0 ? "rgba(238, 245, 247, 0.85)" : "rgba(45, 212, 191, 0.82)";
          }
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }
      ctx.restore();

      // ---- RIGHT: gas evolution bubbles ----
      bubbles.forEach((b) => {
        b.y -= b.v * params.current.flux;
        if (b.y < -0.08) {
          b.y = 1.1;
          b.x = Math.random();
        }
        const bx = W * 0.81 + (b.x - 0.5) * Math.min(W * 0.2, 140) + Math.sin(t * 2 + b.r) * 8;
        const by = b.y * H;
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        const bg = ctx.createRadialGradient(bx - b.r * 0.3, by - b.r * 0.3, 1, bx, by, b.r);
        bg.addColorStop(0, "rgba(255,255,255,0.65)");
        bg.addColorStop(0.5, "rgba(45,212,191,0.18)");
        bg.addColorStop(1, "rgba(245,196,81,0.45)");
        ctx.fillStyle = bg;
        ctx.fill();
        ctx.strokeStyle = "rgba(255,255,255,0.35)";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  return (
    <section id="interface" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="The Electrochemical Interface"
          title="Where liquid, solid and gas meet."
          sub="Dynamic triple-phase boundaries where electrons, ions and fuel molecules transform — liquid electrolyte ripples on the left, the nanoparticle catalyst lattice at the center, gas evolution on the right."
        />
        <Reveal>
          <div
            ref={wrapRef}
            data-testid="interface-canvas-container"
            className="relative overflow-hidden rounded-2xl border border-electro-cyan/25 bg-gradient-to-b from-[#0c2635] to-[#091822] shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
          >
            <canvas ref={canvasRef} className="block h-[300px] w-full sm:h-[360px]" aria-label="Animated solid-liquid-gas electrochemical interface" />

            <div className="absolute left-4 top-4 flex flex-wrap items-center gap-2.5 sm:left-5">
              <button
                data-testid="interface-play-pause-button"
                onClick={() => setPlaying((v) => !v)}
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-electro-cyan/50"
              >
                {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {playing ? "Pause" : "Play"}
              </button>
              <label className="glass hidden items-center gap-3 rounded-full px-4 py-2 font-mono text-[11px] text-slate-300 sm:flex">
                ION FLUX ×{flux.toFixed(2)}
                <input
                  data-testid="interface-flux-slider"
                  type="range"
                  min="0.4"
                  max="2"
                  step="0.05"
                  value={flux}
                  onChange={(e) => setFlux(parseFloat(e.target.value))}
                  className="h-1 w-24 cursor-pointer appearance-none rounded-full bg-white/15 accent-electro-cyan"
                />
              </label>
              <button
                data-testid="interface-active-sites-toggle"
                onClick={() => setSites((v) => !v)}
                className={`glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  sites ? "text-electro-goldL" : "text-slate-400"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full transition ${
                    sites ? "bg-electro-goldL shadow-[0_0_10px_#FBBF24]" : "bg-slate-600"
                  }`}
                />
                Active sites
              </button>
            </div>

            <div className="pointer-events-none absolute bottom-4 left-1/2 w-[92%] max-w-fit -translate-x-1/2 truncate rounded-full border border-white/10 bg-[#030712]/80 px-5 py-2 text-center font-mono text-[11px] text-slate-300 backdrop-blur sm:text-xs">
              Liquid Ripples (Left) · Solid Nanoparticle Lattice (Center) · Gas Evolution Bubbles (Right)
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 flex items-center gap-2 font-mono text-[11px] tracking-wider text-slate-500">
            <Waves className="h-3.5 w-3.5 text-electro-cyan" />
            Live mathematical simulation of mass transport at the solid–liquid–gas junction.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
