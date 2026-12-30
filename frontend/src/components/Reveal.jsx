import { motion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];

export function Reveal({ children, className = "", delay = 0, y = 32, once = true }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const lineVariants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 1, ease: EASE } },
};

export function MaskedLines({
  lines,
  className = "",
  lineClassName = "",
  mode = "view",
  delay = 0,
  stagger = 0.1,
}) {
  return (
    <motion.span
      className={className}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      initial="hidden"
      {...(mode === "load"
        ? { animate: "show" }
        : { whileInView: "show", viewport: { once: true, amount: 0.3 } })}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.1em]">
          <motion.span className={`block will-change-transform ${lineClassName}`} variants={lineVariants}>
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export function SectionHead({ eyebrow, title, sub, align = "left" }) {
  const centered = align === "center";
  return (
    <div className={`mb-12 sm:mb-16 ${centered ? "text-center" : ""}`}>
      <Reveal y={16}>
        <p
          className={`mb-4 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-electro-cyan ${
            centered ? "justify-center" : ""
          }`}
        >
          <span className="h-px w-8 bg-gradient-to-r from-electro-cyan to-transparent" />
          {eyebrow}
          {centered && <span className="h-px w-8 bg-gradient-to-l from-electro-cyan to-transparent" />}
        </p>
      </Reveal>
      <MaskedLines
        mode="view"
        lines={[title]}
        className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
      />
      {sub && (
        <Reveal delay={0.15} y={16}>
          <p className={`mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg ${centered ? "mx-auto" : ""}`}>
            {sub}
          </p>
        </Reveal>
      )}
    </div>
  );
}
