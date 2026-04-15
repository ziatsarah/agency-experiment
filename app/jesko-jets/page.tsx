"use client";

import dynamic from "next/dynamic";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { H1, H2, H3, Body, Caption } from "@/components/ui/Typography";

const JeskoAircraftScene = dynamic(
  () => import("@/components/3d/JeskoAircraftScene"),
  { ssr: false, loading: () => <div className="w-full h-full bg-jj-cream" /> }
);

// ── Easing ─────────────────────────────────────────────────────────────────
const EXPO = [0.16, 1, 0.3, 1] as const;
const CINEMATIC = [0.76, 0, 0.24, 1] as const;

// ── Fade-up variant ─────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EXPO } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
};

// ── Feature card data ───────────────────────────────────────────────────────
const FEATURES = [
  {
    title: "Direct Access to Private Travel",
    body: "Fly beyond boundaries with Jesko Jets. Our global operations ensure seamless, personalized travel experiences — from the first call to landing. Every journey is tailored to your comfort, privacy, and schedule.",
  },
  {
    title: "Your Freedom to Enjoy Life",
    body: "We value your time above all. Jesko Jets gives you the freedom to live, work, and relax wherever life takes you — without compromise.",
  },
  {
    title: "Precision and Excellence",
    body: "From route planning to in-flight service — every detail reflects our dedication to perfection. Our crew and fleet meet the highest global standards.",
  },
  {
    title: "Global Reach, Personal Touch",
    body: "With access to destinations in over 150 countries, Jesko Jets brings the world closer to you. Our experts manage every aspect of your flight, guaranteeing a smooth and memorable journey.",
  },
];

// ── Specs data ───────────────────────────────────────────────────────────────
const SPECS = [
  { label: "Maximum Operating Range", value: "11,263 KM" },
  { label: "Speed", value: "480 KNOTS" },
  { label: "Passenger Capacity", value: "Up to 12 Seats (+1 Cabin Server)" },
  { label: "Endurance", value: "14 hrs (Maximum for European Based Aircraft)" },
  { label: "Baggage Capacity", value: "5.52 M³" },
  { label: "Cruising Altitude", value: "15,544 M" },
];

const CABIN_SPECS = [
  { label: "Cabin Length", value: "14.05 M²" },
  { label: "Cabin Width", value: "2.49 M²" },
  { label: "Cabin Height", value: "1.92 M²" },
];

// ============================================================================
// NAVIGATION
// ============================================================================
function JeskoNav() {
  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-5 md:px-14"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EXPO }}
    >
      {/* Left links */}
      <div className="flex items-center gap-7">
        {["About", "Our Fleet", "Advantages", "Global"].map((item) => (
          <button
            key={item}
            className="type-caption text-[11px] text-jj-warm-white/80 hover:text-jj-warm-white transition-colors duration-200 cursor-default"
          >
            {item}
          </button>
        ))}
      </div>

      {/* Wordmark */}
      <span
        className="absolute left-1/2 -translate-x-1/2 font-display font-light tracking-[0.22em] text-jj-warm-white text-sm"
        style={{ fontStretch: "normal", textTransform: "none", letterSpacing: "0.18em" }}
      >
        Jesko Jets
      </span>

      {/* Right contact */}
      <div className="flex items-center gap-6">
        <span className="type-caption text-[11px] text-jj-warm-white/80 hidden md:block">
          +971 54 432 5050
        </span>
        <span className="type-caption text-[11px] text-jj-warm-white/80 hidden md:block">
          info@jeskojets.com
        </span>
      </div>
    </motion.nav>
  );
}

// ============================================================================
// FLOATING BOOK BUTTON
// ============================================================================
function BookButton() {
  return (
    <motion.div
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 1.2, ease: EXPO }}
    >
      <button className="group flex items-center gap-3 bg-jj-warm-white text-jj-ink rounded-full px-6 py-3 hover:bg-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-xl cursor-default">
        <H3 as="span" className="text-[10px] text-jj-ink">
          Book the Flight
        </H3>
        <span className="text-jj-ink text-sm">✈</span>
      </button>
    </motion.div>
  );
}

// ============================================================================
// SECTION 1 — HERO (Blue sky)
// ============================================================================
function HeroSection() {
  const reduced = useReducedMotion();
  return (
    <section
      className="relative min-h-screen overflow-hidden flex flex-col"
      style={{
        background:
          "radial-gradient(ellipse 130% 120% at 50% 0%, #9ECCE0 0%, #7AB0C8 25%, #5A92AC 55%, #3E7490 80%, #2B5C78 100%)",
      }}
    >
      {/* Sky texture overlay */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 80% 40% at 30% 60%, rgba(255,255,255,0.25) 0%, transparent 70%), radial-gradient(ellipse 60% 30% at 70% 40%, rgba(255,255,255,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Nav spacer */}
      <div className="h-20" />

      {/* Hero text */}
      <motion.div
        className="relative z-10 flex-1 flex flex-col justify-center px-8 md:px-14 pb-8"
        variants={reduced ? {} : stagger}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={reduced ? {} : fadeUp} className="max-w-5xl">
          <H1
            className="text-jj-warm-white"
            style={{
              fontSize: "clamp(2.4rem, 6.5vw, 5.8rem)",
              fontStretch: "expanded",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
            }}
          >
            Jesko Jets<sup className="text-[0.4em] align-super">®</sup> is a
            private aviation operator with over 5,000 missions completed across
            150+ countries. From international executives to global industries,
            our clients trust us to deliver on time, every time.
          </H1>
        </motion.div>

        {/* Brand mark row */}
        <motion.div
          variants={reduced ? {} : fadeUp}
          className="flex items-center gap-6 mt-16 mb-10"
        >
          {/* Globe + monogram */}
          <div className="flex items-center gap-3 opacity-70">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="12" stroke="white" strokeWidth="1.5" />
              <ellipse cx="14" cy="14" rx="6" ry="12" stroke="white" strokeWidth="1.5" />
              <line x1="2" y1="14" x2="26" y2="14" stroke="white" strokeWidth="1.5" />
              <line x1="2" y1="8" x2="26" y2="8" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
              <line x1="2" y1="20" x2="26" y2="20" stroke="white" strokeWidth="1" strokeDasharray="2 2" />
            </svg>
            <span
              className="font-display text-jj-warm-white/80 text-xl font-thin tracking-widest"
              style={{ letterSpacing: "0.1em" }}
            >
              JC
            </span>
          </div>
          <div>
            <div className="type-h3 text-[8px] text-jj-warm-white/60">
              JESKO JETS
            </div>
            <div className="type-h3 text-[7px] text-jj-warm-white/40">
              GLOBAL PRIVATE AVIATION
            </div>
          </div>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={reduced ? {} : stagger}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-10 max-w-4xl"
        >
          {FEATURES.map((f, i) => (
            <motion.div key={i} variants={reduced ? {} : fadeUp} className="group">
              <H2
                className="text-jj-warm-white mb-2"
                style={{
                  fontSize: "clamp(1rem, 2vw, 1.35rem)",
                  fontStretch: "expanded",
                  lineHeight: 1.25,
                }}
              >
                {f.title}
              </H2>
              {/* Gold rule */}
              <div className="w-8 h-px bg-jj-warm-white/40 mb-3 group-hover:w-14 transition-all duration-500" />
              <Body className="text-jj-warm-white/65 text-[0.82rem] leading-relaxed">
                {f.body}
              </Body>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

// ============================================================================
// SECTION 2 + 3 — AIRCRAFT (sticky 3D + scrolling panels)
// ============================================================================
function AircraftSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const aircraftProgressRef = useRef(0);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  // Smooth spring for aircraft tilt
  const springProgress = useSpring(scrollYProgress, { stiffness: 60, damping: 20 });
  // Keep a plain ref in sync for the Three.js prop (avoids re-render per frame)
  useMotionValueEvent(springProgress, "change", (v) => {
    aircraftProgressRef.current = v;
  });
  // Aircraft scale: starts at 0.92 and grows to 1.0
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.92, 1.0]);
  const specsOpacity = useTransform(scrollYProgress, [0.0, 0.15, 0.45, 0.55], [0, 1, 1, 0]);
  const luxuryOpacity = useTransform(scrollYProgress, [0.45, 0.6, 0.88, 1.0], [0, 1, 1, 0]);

  return (
    <div
      ref={containerRef}
      className="relative"
      style={{ height: "260vh", background: "#E8DDD0" }}
    >
      {/* ── Sticky aircraft ── */}
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* Section label - top right */}
        <motion.div
          className="absolute top-6 right-8 md:right-14 z-20 text-right"
          style={{ opacity: specsOpacity }}
        >
          <H3 className="text-[9px] text-jj-ink/50">
            Direct Access to Private Travel
          </H3>
          <Caption className="text-[10px] text-jj-ink/40 mt-1">
            +971 54 432 5050
          </Caption>
          <Caption className="text-[10px] text-jj-ink/40">
            info@jeskojets.com
          </Caption>
        </motion.div>

        {/* Aircraft Canvas */}
        <motion.div
          className="absolute inset-0 z-0"
          style={{ scale }}
        >
          <JeskoAircraftScene
            scrollProgress={aircraftProgressRef.current}
            className="w-full h-full"
          />
        </motion.div>

        {/* Aircraft model label - bottom right */}
        <div className="absolute bottom-8 right-8 md:right-14 z-20 flex items-center gap-6">
          <H3
            className="text-[9px] text-jj-ink/45"
          >
            Gulfstream
          </H3>
          <div className="w-12 h-px bg-jj-ink/20" />
          <H3
            className="text-[9px] text-jj-ink/45"
          >
            650ER
          </H3>
        </div>

        {/* ── Specs panel (first scroll phase) ── */}
        <motion.div
          className="absolute bottom-12 left-8 md:left-14 z-20 max-w-xs"
          style={{ opacity: specsOpacity }}
        >
          {/* Description */}
          <Body className="text-jj-ink/60 text-[0.78rem] leading-relaxed mb-8 max-w-[260px]">
            A true time-saving machine — it brings Tokyo and New York an hour
            closer, and at 92% of the speed of sound, it can circle the globe
            with just a single stop.
          </Body>

          {/* Specs grid */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-3 mb-6">
            {SPECS.map(({ label, value }) => (
              <div key={label}>
                <H3 className="text-[7px] text-jj-ink/40 mb-0.5">{label}</H3>
                <Caption className="text-[11px] text-jj-ink font-medium">
                  {value}
                </Caption>
              </div>
            ))}
          </div>

          <div className="border-t border-jj-ink/15 pt-4">
            <H3 className="text-[7px] text-jj-ink/40 mb-3">Specification</H3>
            <div className="space-y-1">
              {CABIN_SPECS.map(({ label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <Caption className="text-[11px] text-jj-ink/60 w-28">
                    {label}
                  </Caption>
                  <Caption className="text-[11px] text-jj-ink">
                    {value}
                  </Caption>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── Absolute overlay panels ── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* ── "Fly in Luxury" panel — occupies bottom 50% of scroll ── */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[130vh] flex flex-col justify-center pointer-events-none"
          style={{ opacity: luxuryOpacity }}
        >
          {/* Split text flanking aircraft */}
          <div className="relative px-6 md:px-12">
            {/* Left word */}
            <H1
              className="text-jj-ink absolute left-8 md:left-12"
              style={{
                fontSize: "clamp(3.5rem, 10vw, 8.5rem)",
                fontStretch: "expanded",
                lineHeight: 1,
                letterSpacing: "-0.02em",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              Fly in
            </H1>

            {/* Right word */}
            <H1
              className="text-jj-ink absolute right-8 md:right-12"
              style={{
                fontSize: "clamp(3.5rem, 10vw, 8.5rem)",
                fontStretch: "expanded",
                lineHeight: 1,
                letterSpacing: "-0.02em",
                top: "50%",
                transform: "translateY(-50%)",
              }}
            >
              Luxury
            </H1>
          </div>

          {/* Subtitle block - bottom left */}
          <div className="absolute bottom-[18vh] left-8 md:left-12 max-w-[180px]">
            <H2
              className="text-jj-ink"
              style={{
                fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
                fontStretch: "expanded",
                lineHeight: 1.25,
              }}
            >
              Luxury
              <br />
              that moves
              <br />
              with you
            </H2>
          </div>

          {/* Engine text - bottom right */}
          <div className="absolute bottom-[18vh] right-8 md:right-14 max-w-[280px] text-right">
            <H3 className="text-[8px] text-jj-ink/50 mb-2">Gulfstream · 650ER</H3>
            <Body className="text-jj-ink/55 text-[0.76rem] leading-relaxed">
              Wings designed to minimise any disturbance that could disrupt its
              natural aerodynamic balance — powered by Rolls-Royce BR725 AI-12
              engines, the G650 is engineered for exceptional range and top-end
              speed.
            </Body>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// ============================================================================
// SECTION 4 — PORTHOLE (We are movement / distinction)
// ============================================================================
function PortholeSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const portholeScale = useTransform(scrollYProgress, [0, 0.35], [0.6, 1]);
  const portholeOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);
  const textLeftX = useTransform(scrollYProgress, [0.15, 0.45], [-60, 0]);
  const textRightX = useTransform(scrollYProgress, [0.15, 0.45], [60, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen overflow-hidden flex flex-col justify-center"
      style={{ background: "#1A1610" }}
    >
      {/* Nav stripe for this section (dark) */}
      <div className="absolute top-0 left-0 right-0 h-16 z-10" />

      {/* ── Porthole window ── */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none"
        style={{ scale: portholeScale, opacity: portholeOpacity }}
      >
        <div
          className="relative overflow-hidden"
          style={{
            width: "min(65vw, 55vh)",
            height: "min(75vw, 65vh)",
            borderRadius: "50%",
            background:
              "radial-gradient(ellipse 100% 100% at 50% 30%, #9ECCE0 0%, #7AB0C8 35%, #5A9AB8 65%, #3E7A96 100%)",
            boxShadow: "inset 0 4px 24px rgba(0,0,0,0.4), 0 0 0 8px #2A2418, 0 0 0 12px #3A3228",
          }}
        >
          {/* Sky clouds inside porthole */}
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 25% at 35% 45%, rgba(255,255,255,0.7) 0%, transparent 70%), radial-gradient(ellipse 40% 20% at 65% 55%, rgba(255,255,255,0.5) 0%, transparent 70%), radial-gradient(ellipse 30% 15% at 50% 35%, rgba(255,255,255,0.4) 0%, transparent 70%)",
            }}
          />
          {/* Jesko Jets watermark inside window */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-display font-extralight text-white/35"
              style={{
                fontSize: "clamp(0.7rem, 2.5vw, 1.2rem)",
                letterSpacing: "0.25em",
                fontStretch: "normal",
              }}
            >
              Jesko Jets
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── Text layer ── */}
      <div className="relative z-10 min-h-screen flex flex-col justify-between px-8 md:px-14 py-28">
        {/* Top row: left heading + right heading */}
        <div className="flex items-start justify-between">
          <motion.div style={{ x: textLeftX, opacity: portholeOpacity }}>
            <H1
              className="text-jj-warm-white"
              style={{
                fontSize: "clamp(2.6rem, 8vw, 6.5rem)",
                fontStretch: "expanded",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
              }}
            >
              We are
              <br />
              movement
            </H1>
          </motion.div>

          <motion.div
            className="text-right mt-auto self-end"
            style={{ x: textRightX, opacity: portholeOpacity }}
          >
            <H1
              className="text-jj-warm-white"
              style={{
                fontSize: "clamp(2.6rem, 8vw, 6.5rem)",
                fontStretch: "expanded",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
              }}
            >
              We are
              <br />
              distinction
            </H1>
          </motion.div>
        </div>

        {/* Bottom row: tagline + scroll indicator */}
        <motion.div
          className="flex items-end justify-between"
          style={{ opacity: portholeOpacity }}
        >
          <div className="max-w-[240px]">
            <H2
              className="text-jj-warm-white mb-3"
              style={{
                fontSize: "clamp(1rem, 2.2vw, 1.4rem)",
                fontStretch: "expanded",
                lineHeight: 1.2,
              }}
            >
              Your freedom
              <br />
              to enjoy life
            </H2>
            <Body className="text-jj-warm-white/50 text-[0.78rem] leading-relaxed">
              Every flight is designed around your comfort, time, and ambitions
              — so you can focus on what truly matters, while we take care of
              everything else.
            </Body>
          </div>

          {/* Scroll indicator */}
          <div className="flex items-center gap-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-px h-8 bg-jj-warm-white/25" />
              <H3 className="text-[7px] text-jj-warm-white/35">Scroll Down</H3>
            </div>
            <H3 className="text-[7px] text-jj-warm-white/35">
              To Start The Journey
            </H3>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================================
// PAGE
// ============================================================================
export default function JeskoJetsPage() {
  return (
    <main className="relative">
      <JeskoNav />
      <BookButton />
      <HeroSection />
      <AircraftSection />
      <PortholeSection />
    </main>
  );
}
