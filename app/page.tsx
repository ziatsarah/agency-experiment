"use client";

import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { H1, H3, Caption } from "@/components/ui/Typography";

// 3D scene is always client-only — never touches the server render path
const OrbScene = dynamic(() => import("@/components/3d/OrbScene"), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-onyx" />,
});

// ── Cinematic easing presets ───────────────────────────────────────────────
const EXPO_OUT = [0.16, 1, 0.3, 1] as const;
const CINEMATIC = [0.76, 0, 0.24, 1] as const;

// ── Stagger container ──────────────────────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.3,
    },
  },
};

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EXPO_OUT },
  },
};

const lineVariants = {
  hidden: { scaleX: 0, originX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 1.1, ease: CINEMATIC, delay: 0.1 },
  },
};

// ── Status pill ────────────────────────────────────────────────────────────
function StatusPill({ label, active = true }: { label: string; active?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.3em] uppercase text-ghost-dim">
      <span
        className={`inline-block w-1.5 h-1.5 rounded-full ${
          active ? "bg-gold animate-pulse" : "bg-ghost-dim"
        }`}
      />
      {label}
    </span>
  );
}

// ── Metric block ───────────────────────────────────────────────────────────
function Metric({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1 border-l border-gold/30 pl-4">
      <span
        className="font-mono text-2xl font-black text-gold tabular-nums leading-none"
        aria-label={`${value} ${label}`}
      >
        {value}
      </span>
      <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-ghost-dim">
        {label}
      </span>
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────────────────
export default function HoldingPage() {
  const reducedMotion = useReducedMotion();

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-onyx">

      {/* ── 3D canvas — full bleed background ── */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <OrbScene />
        {/* Radial vignette to ground the orb */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 20%, #0D0D0D 85%)",
          }}
        />
      </div>

      {/* ── Top navigation bar ── */}
      <motion.header
        className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-7 md:px-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 0.1 }}
      >
        <div className="flex items-center gap-3">
          {/* Wordmark */}
          <span className="font-mono text-[11px] tracking-[0.45em] uppercase text-ghost font-bold">
            Agency
          </span>
          <span className="w-px h-4 bg-ghost/20" />
          <StatusPill label="System Online" />
        </div>

        <div className="hidden md:flex items-center gap-8">
          {["Studio", "Work", "Process", "Contact"].map((item) => (
            <button
              key={item}
              className="font-mono text-[10px] tracking-[0.3em] uppercase text-ghost-dim hover:text-gold transition-colors duration-200 cursor-default"
            >
              {item}
            </button>
          ))}
        </div>
      </motion.header>

      {/* ── Main content ── */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-8 md:px-16">

        <motion.div
          className="flex flex-col items-center text-center max-w-5xl mx-auto"
          variants={reducedMotion ? {} : containerVariants}
          initial="hidden"
          animate="visible"
        >

          {/* Eyebrow label — H3 small-caps style */}
          <motion.div
            className="mb-10"
            variants={reducedMotion ? {} : fadeUpVariants}
          >
            <H3 as="p" className="text-label text-gold">
              Digital Creative Agency
            </H3>
          </motion.div>

          {/* Hero headline — H1 with Archivo Expanded Black */}
          <motion.div
            className="mb-8"
            variants={reducedMotion ? {} : fadeUpVariants}
          >
            <H1 className="text-display-2xl text-ghost leading-[0.88]">
              WE BUILD
              <br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px #C9A96E" }}
              >
                WORLDS.
              </span>
            </H1>
          </motion.div>

          {/* Gold rule */}
          <motion.div
            className="w-full max-w-sm h-px bg-gold mb-10"
            variants={reducedMotion ? {} : lineVariants}
          />

          {/* Sub-headline — Body type */}
          <motion.div
            className="max-w-sm mb-16"
            variants={reducedMotion ? {} : fadeUpVariants}
          >
            <Caption className="text-ghost-dim text-center text-base leading-loose">
              Immersive web experiences for brands that refuse to be ordinary.
            </Caption>
          </motion.div>

          {/* Metrics row */}
          <motion.div
            className="flex flex-wrap items-center justify-center gap-8 md:gap-12 mb-16"
            variants={reducedMotion ? {} : fadeUpVariants}
          >
            <Metric value="$10K+" label="Project Floor" />
            <Metric value="60fps" label="Motion Standard" />
            <Metric value="90+" label="Lighthouse Score" />
          </motion.div>

          {/* CTA */}
          <motion.div
            className="flex flex-col sm:flex-row items-center gap-4"
            variants={reducedMotion ? {} : fadeUpVariants}
          >
            <button
              className="group relative inline-flex items-center gap-3 bg-gold text-onyx font-mono text-[11px] tracking-[0.35em] uppercase font-bold px-8 py-4 overflow-hidden transition-transform duration-200 hover:scale-[1.02] active:scale-[0.99] cursor-default"
              aria-label="Begin the Jesko Jets project"
            >
              <H3 as="span" className="relative z-10 text-label text-onyx">
                Begin Jesko Jets Brief
              </H3>
              <span className="relative z-10 text-base leading-none">→</span>
              {/* Gold shimmer sweep */}
              <span
                className="absolute inset-0 translate-x-[-100%] bg-white/20 skew-x-[-20deg] transition-transform duration-500 group-hover:translate-x-[200%]"
                aria-hidden="true"
              />
            </button>

            <button className="font-mono text-[11px] tracking-[0.35em] uppercase text-ghost-dim hover:text-ghost transition-colors duration-200 cursor-default">
              View Agency Rulebooks →
            </button>
          </motion.div>

        </motion.div>
      </div>

      {/* ── Bottom status bar ── */}
      <motion.footer
        className="absolute bottom-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6 md:px-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 1.6 }}
      >
        <div className="flex items-center gap-6">
          <StatusPill label="Client #001: Jesko Jets" active />
          <span className="hidden md:block font-mono text-[9px] tracking-[0.3em] uppercase text-ghost/20">
            Gate 0 Complete — Awaiting Brief
          </span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-ghost/20">
            Next.js 16 · R3F · Framer Motion
          </span>
        </div>
      </motion.footer>

      {/* ── Subtle corner decorations ── */}
      <div className="absolute top-7 right-7 w-16 h-16 border-t border-r border-gold/20 pointer-events-none z-20" aria-hidden="true" />
      <div className="absolute bottom-7 left-7 w-16 h-16 border-b border-l border-gold/20 pointer-events-none z-20" aria-hidden="true" />

    </main>
  );
}
