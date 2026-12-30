import { useEffect, useRef, useState } from "react";
import { Activity } from "lucide-react";
import { Reveal, SectionHead } from "./Reveal";

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function Metric({ label, value, accent, tid }) {
  return (
    <div data-testid={tid} className="glass rounded-xl px-4 py-3.5">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className={`mt-1 font-display text-lg font-bold sm:text-xl ${accent}`}>{value}</p>
    </div>
  );
}

export default function AEMSection() {
  const canvasRef = useRef(null);
  const countRef = useRef(0);
  const vRef = useRef(1.85);
  const [voltage, setVoltage] = useState(1.85);
  const [bubbles, setBubbles] = useState(0);

  useEffect(() => {
    vRef.current = voltage;
  }, [voltage]);

  useEffect(() => {
    const id = setInterval(() => setBubbles(countRef.current), 500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const DPR = Math.min(window.devicePixelRatio, 2);
    let raf = 0;
    let et = 0;
    let visible = true;

    const h2Bubbles = Array.from({ length: 34 }, () => ({
      ox: (Math.random() - 0.5) * 64,
      y: Math.random(),
      r: 2.5 + Math.random() * 8.5,
      v: 0.004 + Math.random() * 0.006,
    }));
    const o2Bubbles = Array.from({ length: 28 }, () => ({
      ox: (Math.random() - 0.5) * 60,
      y: Math.random(),
      r: 2.5 + Math.random() * 7.5,
      v: 0.003 + Math.random() * 0.005,
    }));
    const ohIons = Array.from({ length: 26 }, () => ({
      x: 0.28 + Math.random() * 0.44,
      y: 0.3 + Math.random() * 0.5,
      v: 0.0012 + Math.random() * 0.0018,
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
      if (!visible) return;
      const W = rect.width;
      const H = rect.height;
      et += 0.03;
      const vF = 0.55 + (vRef.current - 1.5) * 1.15;

      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = "#041623";
      ctx.fillRect(0, 0, W, H);

      const tx = Math.max(28, W * 0.1);
      const tw = W - tx * 2;
      const ty = H * 0.2;
      const th = H * 0.64;
      const waterTop = ty + th * 0.12;
      const cathodeX = tx + tw * 0.18;
      const anodeX = tx + tw * 0.82;
      const memX = tx + tw * 0.5;
      const elecW = Math.min(34, tw * 0.05);
      const elecTop = ty + th * 0.06;
      const elecH = th * 0.82;
      const wireY = H * 0.1;

      // wires
      ctx.strokeStyle = "rgba(203, 213, 225, 0.78)";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cathodeX, elecTop);
      ctx.lineTo(cathodeX, wireY);
      ctx.lineTo(anodeX, wireY);
      ctx.lineTo(anodeX, elecTop);
      ctx.stroke();

      // moving charge carriers on the wire
      const flow = (et * 0.35 * vF) % 1;
      for (let k = 0; k < 3; k++) {
        const p = (flow + k / 3) % 1;
        const x = anodeX + (cathodeX - anodeX) * p;
        ctx.beginPath();
        ctx.arc(x, wireY, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = "#FBBF24";
        ctx.shadowColor = "rgba(251, 191, 36, 0.9)";
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(cathodeX, wireY + (elecTop - wireY) * ((p + 0.33) % 1), 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(251, 191, 36, 0.7)";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(anodeX, wireY + (elecTop - wireY) * ((p + 0.66) % 1), 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // DC source pill
      const pillW = 92;
      const pillH = 28;
      ctx.fillStyle = "#f8fafc";
      roundRectPath(ctx, memX - pillW / 2, wireY - pillH / 2, pillW, pillH, 7);
      ctx.fill();
      ctx.fillStyle = "#041623";
      ctx.font = "700 13px 'IBM Plex Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("-  DC  +", memX, wireY + 1);
      ctx.textBaseline = "alphabetic";

      // electrolyte
      ctx.save();
      roundRectPath(ctx, tx, ty, tw, th, 20);
      ctx.clip();

      ctx.fillStyle = "rgba(14, 58, 72, 0.65)";
      ctx.fillRect(tx, waterTop, tw, th);

      ctx.beginPath();
      ctx.moveTo(tx, waterTop);
      for (let x = tx; x <= tx + tw; x += 12) {
        ctx.lineTo(x, waterTop + Math.sin(x * 0.02 + et) * 2.5);
      }
      ctx.strokeStyle = "rgba(186, 230, 253, 0.45)";
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // gold AEM membrane with glow pulse
      const glow = 0.75 + 0.25 * Math.sin(et * 1.8);
      const mGrad = ctx.createLinearGradient(memX - 6, 0, memX + 6, 0);
      mGrad.addColorStop(0, "#7a7048");
      mGrad.addColorStop(0.5, "#eedd9e");
      mGrad.addColorStop(1, "#7a7048");
      ctx.fillStyle = mGrad;
      ctx.fillRect(memX - 6, waterTop, 12, th * 0.78);
      ctx.shadowColor = "rgba(245, 196, 81, 0.55)";
      ctx.shadowBlur = 18 * glow;
      ctx.fillRect(memX - 2, waterTop, 4, th * 0.78);
      ctx.shadowBlur = 0;

      // cathode — silver
      const cGrad = ctx.createLinearGradient(cathodeX - elecW / 2, 0, cathodeX + elecW / 2, 0);
      cGrad.addColorStop(0, "#475569");
      cGrad.addColorStop(0.45, "#e2e8f0");
      cGrad.addColorStop(1, "#334155");
      ctx.fillStyle = cGrad;
      roundRectPath(ctx, cathodeX - elecW / 2, elecTop, elecW, elecH, 4);
      ctx.fill();

      // anode — copper
      const aGrad = ctx.createLinearGradient(anodeX - elecW / 2, 0, anodeX + elecW / 2, 0);
      aGrad.addColorStop(0, "#5c3322");
      aGrad.addColorStop(0.45, "#d69e80");
      aGrad.addColorStop(1, "#432216");
      ctx.fillStyle = aGrad;
      roundRectPath(ctx, anodeX - elecW / 2, elecTop, elecW, elecH, 4);
      ctx.fill();

      // OH- ions drifting
      ohIons.forEach((ion) => {
        ion.x += ion.v * vF;
        if (ion.x > 0.74) ion.x = 0.26;
        const ix = tx + tw * ion.x;
        const iy = ty + th * ion.y + Math.sin(et * 1.5 + ion.y * 12) * 3;
        ctx.beginPath();
        ctx.arc(ix, iy, 3.3, 0, Math.PI * 2);
        ctx.fillStyle = "#e5cf7e";
        ctx.shadowColor = "rgba(229, 207, 126, 0.7)";
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      // H2 at cathode
      h2Bubbles.forEach((b) => {
        b.y -= b.v * vF;
        if (b.y < 0) {
          b.y = 1;
          countRef.current += 1;
        }
        const bx = cathodeX + b.ox + Math.sin(et * 2 + b.r) * 3;
        const by = waterTop + b.y * (elecH - 8);
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(226, 232, 240, 0.16)";
        ctx.fill();
        ctx.strokeStyle = "rgba(241, 245, 249, 0.65)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bx - b.r * 0.3, by - b.r * 0.3, b.r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.75)";
        ctx.fill();
      });

      // O2 at anode
      o2Bubbles.forEach((b) => {
        b.y -= b.v * vF;
        if (b.y < 0) {
          b.y = 1;
          countRef.current += 1;
        }
        const bx = anodeX + b.ox + Math.cos(et * 2 + b.r) * 3;
        const by = waterTop + b.y * (elecH - 8);
        ctx.beginPath();
        ctx.arc(bx, by, b.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(254, 215, 170, 0.14)";
        ctx.fill();
        ctx.strokeStyle = "rgba(253, 230, 138, 0.55)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(bx - b.r * 0.3, by - b.r * 0.3, b.r * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.7)";
        ctx.fill();
      });

      ctx.restore();

      // tank border
      ctx.strokeStyle = "rgba(148, 163, 184, 0.6)";
      ctx.lineWidth = 2;
      roundRectPath(ctx, tx, ty, tw, th, 20);
      ctx.stroke();

      // labels
      ctx.fillStyle = "#eef5f7";
      ctx.font = "600 13px 'IBM Plex Sans', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Membrane · OH⁻ →", memX, ty + 18);
      ctx.fillText("H₂ at cathode", cathodeX, ty + th + 24);
      ctx.fillText("O₂ at anode", anodeX, ty + th + 24);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const current = Math.max(80, Math.round((voltage - 1.23) * 1240));
  const ohEff = Math.min(99.9, 88 + (voltage - 1.5) * 23).toFixed(1);

  return (
    <section id="aem-cell" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHead
          eyebrow="AEM Cell · Live Simulation"
          title="Alkaline Water Electrolyzer (AEM Cell)"
          sub="Real-time physics-driven simulation of hydroxide ion (OH⁻) transport across the alkaline anion exchange membrane — with H₂ evolving at the cathode and O₂ at the anode."
        />

        <Reveal>
          <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <Metric tid="aem-metric-voltage" label="Cell Voltage" value={`${voltage.toFixed(2)} V`} accent="text-electro-cyanL" />
            <Metric tid="aem-metric-current" label="Current Density" value={`${current} mA/cm²`} accent="text-electro-emerald" />
            <Metric tid="aem-metric-transfer" label="OH⁻ Transfer" value={`${ohEff}%`} accent="text-electro-goldL" />
            <Metric tid="aem-metric-purity" label="H₂ Purity" value=">99.9%" accent="text-electro-cyanL" />
            <Metric tid="aem-metric-bubbles" label="Molecules Evolved" value={bubbles.toLocaleString()} accent="text-white" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            data-testid="aem-cell-simulation-container"
            className="relative overflow-hidden rounded-2xl border border-electro-gold/25 shadow-[0_24px_60px_rgba(0,0,0,0.4)]"
            style={{ background: "#041623" }}
          >
            <canvas ref={canvasRef} className="block h-[320px] w-full sm:h-[420px]" aria-label="Animated AEM water electrolyzer cell" />
            <div className="absolute left-4 top-4 sm:left-5">
              <label className="glass flex items-center gap-3 rounded-full px-4 py-2 font-mono text-[11px] text-slate-300">
                CELL VOLTAGE
                <input
                  data-testid="aem-voltage-slider"
                  type="range"
                  min="1.5"
                  max="2.2"
                  step="0.05"
                  value={voltage}
                  onChange={(e) => setVoltage(parseFloat(e.target.value))}
                  className="h-1 w-28 cursor-pointer appearance-none rounded-full bg-white/15 accent-electro-gold"
                />
                <span className="font-semibold text-electro-goldL">{voltage.toFixed(2)} V</span>
              </label>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-4 flex items-center gap-2 font-mono text-[11px] tracking-wider text-slate-500">
            <Activity className="h-3.5 w-3.5 text-electro-gold" />
            Simulation readouts — drag the voltage to drive ion transport and gas evolution rates.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
