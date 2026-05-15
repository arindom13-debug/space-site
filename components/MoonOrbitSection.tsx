"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import FloatingRocks from "@/components/FloatingRocks";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function MoonOrbitSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 60,
    damping: 28,
    mass: 0.5,
  });

  // scale: 1.14 gives 7% buffer each side — safely covers the 5% y movement
  const imageY = useTransform(smooth, [0, 1], ["0%", "-5%"]);

  const textOpacity = useTransform(smooth, [0, 0.18, 0.72, 1], [0, 1, 1, 0]);
  const textY = useTransform(smooth, [0, 1], [24, -16]);
  const telemetryOpacity = useTransform(smooth, [0, 0.15, 0.68, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="moon-orbit"
      className="relative min-h-[120vh] flex items-center overflow-hidden"
    >
      {/* Moon — full-bleed, objectPosition pushes moon into right half */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: imageY, scale: 1.14 }}
      >
        <Image
          src="/images/moon-orbit.png"
          alt="The Moon suspended in orbit"
          fill
          priority
          sizes="100vw"
          quality={95}
          style={{ objectFit: "cover", objectPosition: "72% 50%" }}
        />
      </motion.div>

      {/* Left dark zone — clear space for text, no colour tint */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, #050510 0%, rgba(5,5,16,0.97) 14%, rgba(5,5,16,0.82) 28%, rgba(5,5,16,0.42) 40%, rgba(5,5,16,0.08) 50%, transparent 58%)",
          zIndex: 2,
        }}
      />

      {/* Top entry — blends with hero */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{
          height: "38vh",
          background:
            "linear-gradient(to bottom, #050510 0%, rgba(5,5,16,0.86) 28%, transparent 100%)",
          zIndex: 6,
        }}
      />

      {/* Cinematic vignette */}
      <div className="hero-vignette" style={{ zIndex: 4 }} />

      {/* Floating rocks */}
      <FloatingRocks count={10} zIndex={5} />

      {/* Telemetry — top-right */}
      <motion.div
        style={{ opacity: telemetryOpacity }}
        className="absolute top-[16%] right-6 md:right-12 z-10 hidden sm:block text-[10px] mono text-white/32 uppercase text-right"
      >
        <div>384,400 KM · Earth</div>
        <div className="text-white/18">Lunar Approach · Tidal Lock</div>
      </motion.div>

      {/* Designation — top-left */}
      <motion.div
        style={{ opacity: telemetryOpacity }}
        className="absolute top-[16%] left-6 md:left-12 z-10 hidden sm:flex items-center gap-3 text-[10px] mono text-white/32 uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white/30" />
        <span>T+ 03:14:00 · Orbital Coast</span>
      </motion.div>

      {/* Text block — left dark zone */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 flex flex-col gap-8
          px-6 items-center text-center
          sm:items-start sm:text-left sm:px-0 sm:pl-14
          md:pl-20 lg:pl-28
          w-full md:max-w-[42%]"
      >
        <span className="text-[10px] mono text-white/40 uppercase tracking-[0.42em]">
          ── Orbital Silence ──
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE }}
          className="font-serif italic font-light text-white text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08]"
          style={{
            letterSpacing: "-0.03em",
            textShadow: "0 2px 36px rgba(0,0,0,0.80)",
          }}
        >
          Between the world below
          <br />
          and the silence ahead.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.18 }}
          className="text-white/72 text-base md:text-lg leading-[1.85] font-light max-w-sm"
          style={{ textShadow: "0 1px 14px rgba(0,0,0,0.65)" }}
        >
          The Moon hangs in the black, unhurried. From here, Earth is a curved
          horizon — a memory of colour in an ocean of nothing. No sound. No
          wind. Only the slow turning of something ancient and indifferent.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.4 }}
          className="w-10 h-px bg-white/18"
          style={{ transformOrigin: "left" }}
        />
      </motion.div>

      {/* Bottom fade — dissolves into next section */}
      <div
        aria-hidden
        className="absolute bottom-0 inset-x-0 pointer-events-none"
        style={{
          height: "50vh",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(5,6,18,0.28) 18%, rgba(5,6,18,0.65) 42%, rgba(5,6,18,0.90) 66%, rgba(5,6,18,0.98) 84%, #050510 100%)",
          zIndex: 6,
        }}
      />
    </section>
  );
}
