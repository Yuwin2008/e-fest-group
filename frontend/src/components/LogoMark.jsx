import { useEffect, useState } from "react";

export function LogoMark({ className = "h-9 w-9", withText = true }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <defs>
          <linearGradient id="efg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#22D3EE" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <path
          d="M32 8 L52 20 v24 L32 56 L12 44 V20 Z"
          fill="rgba(6,182,212,0.1)"
          stroke="url(#efg)"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M34.5 17 L24 34.5 h6.5 L28 47 40 29 h-6.5 Z" fill="url(#efg)" />
        <ellipse
          cx="32"
          cy="32"
          rx="21"
          ry="7.5"
          fill="none"
          stroke="#F59E0B"
          strokeWidth="2"
          opacity="0.85"
          transform="rotate(-22 32 32)"
        />
        <circle cx="50.5" cy="24.5" r="3" fill="#FBBF24" />
      </svg>
      {withText && (
        <span className="font-display text-lg font-bold tracking-tight text-white">
          E-Fest <span className="text-electro-cyanL">Group</span>
        </span>
      )}
    </span>
  );
}

export function scrollToHash(hash) {
  const lenis = typeof window !== "undefined" ? window.__lenis : null;
  if (!hash || hash === "#") {
    if (lenis) lenis.scrollTo(0, { duration: 1.5 });
    else window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  const el = document.querySelector(hash);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export function ErrorBoundary({ children }) {
  const [err] = useState(null);
  if (err) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-deep p-8 text-center">
        <p className="text-slate-400">Something went wrong rendering the page.</p>
      </div>
    );
  }
  return children;
}
