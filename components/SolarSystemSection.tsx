"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import FloatingRocks from "@/components/FloatingRocks";

const EASE = [0.16, 1, 0.3, 1] as const;

const PLANETS = [
  "Mercury",
  "Venus",
  "Earth",
  "Mars",
  "Jupiter",
  "Saturn",
  "Uranus",
  "Neptune",
];

export default function SolarSystemSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 26,
    mass: 0.5,
  });

  // Planets drift upward very slowly — emphasises scale and distance
  const imageY = useTransform(smooth, [0, 1], ["0%", "-10%"]);

  // Text sits in the dark upper sky, fades with scroll
  const textOpacity = useTransform(smooth, [0, 0.14, 0.72, 1], [0, 1, 1, 0]);
  const textY = useTransform(smooth, [0, 1], [26, -16]);
  const telemetryOpacity = useTransform(smooth, [0, 0.12, 0.70, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="solar-system"
      className="relative min-h-[130vh] flex flex-col items-center justify-start overflow-hidden"
    >
      {/* Solar system — objectPosition pushes the planet lineup into the lower half,
          leaving the darker upper sky clean for text */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: imageY, scale: 1.10 }}
      >
        <Image
          src="/images/solar-system.png"
          alt="The eight planets of our solar system aligned in deep space"
          fill
          priority
          sizes="100vw"
          quality={95}
          style={{ objectFit: "cover", objectPosition: "center 52%" }}
        />
      </motion.div>

      {/* Base tonal veil — blends the image into the page's dark register */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(3,4,14,0.22)", zIndex: 2 }}
      />

      {/* Top entry — continues from MoonOrbitSection's bottom fade */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{
          height: "46vh",
          background:
            "linear-gradient(to bottom, #050510 0%, rgba(5,5,16,0.92) 18%, rgba(5,5,16,0.42) 50%, transparent 100%)",
          zIndex: 6,
        }}
      />

      {/* Radial shadow concentrated behind the text block */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 84% 44% at 50% 32%, rgba(0,2,12,0.58) 0%, transparent 70%)",
          zIndex: 3,
        }}
      />

      {/* Cinematic vignette */}
      <div className="hero-vignette" style={{ zIndex: 4 }} />

      {/* Floating asteroid rocks — drift and rotate lazily through the frame */}
      <FloatingRocks count={28} zIndex={5} />

      {/* Telemetry — top-right */}
      <motion.div
        style={{ opacity: telemetryOpacity }}
        className="absolute top-[16%] right-6 md:right-12 z-10 hidden sm:block text-[10px] mono text-white/28 uppercase text-right"
      >
        <div>Sol System · 8 Worlds</div>
        <div className="text-white/15">~4.6 Billion Years · Active</div>
      </motion.div>

      {/* Telemetry — top-left */}
      <motion.div
        style={{ opacity: telemetryOpacity }}
        className="absolute top-[16%] left-6 md:left-12 z-10 hidden sm:flex items-center gap-3 text-[10px] mono text-white/28 uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/45" />
        <span>Heliocentric Survey · Sol-001</span>
      </motion.div>

      {/* Main text — anchored in the dark upper sky above the planet lineup */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 mt-[18vh] max-w-2xl px-6 flex flex-col items-center text-center gap-8"
      >
        {/* Label */}
        <span className="text-[10px] mono text-white/36 uppercase tracking-[0.42em]">
          ── Sol · Inner &amp; Outer System ──
        </span>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE }}
          className="font-serif italic font-light text-white text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08]"
          style={{
            letterSpacing: "-0.03em",
            textShadow: "0 2px 42px rgba(0,0,0,0.78)",
          }}
        >
          We named them gods
          <br />
          before we knew
          <br />
          they were worlds.
        </motion.h2>

        {/* Paragraph — longer, emotional, educational */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.18 }}
          className="text-white/60 text-base md:text-lg leading-[1.88] font-light max-w-lg"
        >
          Eight worlds orbit the same star as our own. For millennia we named
          them gods — then we built fragile, extraordinary machines and sent
          them to every corner of the family. Voyager. Cassini. New Horizons.
          The question was never whether we could reach them. It was always
          whether we were brave enough to try.
        </motion.p>

        {/* Planet roster — staggered fade-in */}
        <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 pt-1">
          {PLANETS.map((planet, i) => (
            <motion.span
              key={planet}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-8%" }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.07 * i }}
              className="text-[9px] mono text-white/22 uppercase tracking-[0.4em]"
            >
              {planet}
            </motion.span>
          ))}
        </div>

        {/* Thin rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.5 }}
          className="w-10 h-px bg-white/15"
          style={{ transformOrigin: "center" }}
        />
      </motion.div>

      {/* Bottom fade — dissolves into InscriptionSection */}
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 pointer-events-none"
        style={{
          height: "50vh",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(5,6,18,0.28) 16%, rgba(5,6,18,0.66) 40%, rgba(5,6,18,0.90) 64%, rgba(5,6,18,0.98) 82%, #050510 100%)",
          zIndex: 6,
        }}
      />
    </section>
  );
}
