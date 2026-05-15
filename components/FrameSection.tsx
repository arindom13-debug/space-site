"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function FrameSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 26,
    mass: 0.5,
  });

  // Nebula camera-pull: rotation + scale ramp through the section
  const nebulaRotate = useTransform(smooth, [0, 1], [-22, 22]);
  const nebulaScale = useTransform(smooth, [0, 0.5, 1], [0.82, 1.05, 1.25]);
  const nebulaY = useTransform(smooth, [0, 1], [60, -60]);

  // Caption fades in slowly, holds, fades out
  const captionOpacity = useTransform(
    smooth,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0.15]
  );
  const captionY = useTransform(smooth, [0, 1], [30, -30]);

  return (
    <section
      ref={ref}
      id="frame"
      className="relative min-h-[140vh] flex items-center justify-center overflow-hidden"
    >
      {/* Spacecraft window — full-bleed photo base */}
      <div className="absolute inset-0">
        <Image
          src="/images/spacecraft-window.png"
          alt="View through a spacecraft window"
          fill
          priority
          sizes="100vw"
          quality={95}
          style={{ objectFit: "cover", objectPosition: "center" }}
        />
        {/* Dark veil so the nebula and text stay readable over the photo */}
        <div
          className="absolute inset-0"
          style={{
            background: "rgba(4, 4, 18, 0.55)",
          }}
        />
      </div>

      {/* Top entry gradient — section emerges from the darkness of InscriptionSection */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[32vh] pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(4,5,16,0.96) 0%, rgba(4,5,16,0.62) 38%, transparent 100%)",
          zIndex: 20,
        }}
      />

      {/* Bottom exit fade — dissolves into ClosingSection */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[28vh] pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(3,5,15,0.94) 100%)",
          zIndex: 20,
        }}
      />

      {/* Deep-space backdrop — additional violet bloom that holds across the whole section */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(40, 30, 100, 0.18) 0%, rgba(20, 16, 60, 0.06) 50%, transparent 80%)",
        }}
      />

      {/* The nebula — the centerpiece of the scene */}
      <motion.div
        style={{
          rotate: nebulaRotate,
          scale: nebulaScale,
          y: nebulaY,
          width: "180vw",
          height: "180vw",
          maxWidth: "2200px",
          maxHeight: "2200px",
        }}
        className="absolute"
      >
        {/* Outer violet veil */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 55% 35% at 50% 50%, rgba(150, 100, 240, 0.20) 0%, rgba(80, 50, 180, 0.10) 35%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Magenta + crimson core lobe */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 38% 22% at 46% 48%, rgba(255, 110, 170, 0.28) 0%, rgba(220, 60, 140, 0.14) 35%, transparent 70%)",
            filter: "blur(50px)",
            transform: "rotate(-8deg)",
          }}
        />
        {/* Warm amber dust */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 42% 22% at 56% 54%, rgba(255, 175, 100, 0.24) 0%, rgba(220, 120, 70, 0.11) 35%, transparent 70%)",
            filter: "blur(55px)",
            transform: "rotate(14deg)",
          }}
        />
        {/* Cyan filament — pillars-of-creation feel */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 48% 14% at 50% 50%, rgba(120, 220, 255, 0.20) 0%, rgba(80, 180, 240, 0.08) 38%, transparent 68%)",
            filter: "blur(45px)",
            transform: "rotate(28deg)",
          }}
        />
        {/* Dust lane — dark sweep cutting through the body */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(94deg, transparent 38%, rgba(8, 4, 20, 0.50) 49%, rgba(8, 4, 20, 0.28) 51%, transparent 62%)",
            filter: "blur(28px)",
          }}
        />
      </motion.div>

      {/* Emotional text — centered, climax of the journey */}
      <motion.div
        style={{ y: captionY, opacity: captionOpacity }}
        className="relative z-10 flex flex-col items-center gap-7 text-center max-w-lg px-6"
      >
        <span className="text-[10px] mono text-white/40 uppercase tracking-[0.42em]">
          ── Looking Back ──
        </span>
        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE }}
          className="font-serif italic font-light text-white text-4xl md:text-5xl leading-[1.1]"
          style={{
            letterSpacing: "-0.03em",
            textShadow: "0 2px 40px rgba(0,0,0,0.88)",
          }}
        >
          The view that made<br />everything make sense.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.18 }}
          className="text-white/65 text-base md:text-lg leading-[1.85] font-light max-w-md"
          style={{ textShadow: "0 1px 16px rgba(0,0,0,0.72)" }}
        >
          Forty-six billion kilometres from nothing — a pale curve of light
          below. Everything you have ever known. Everyone you have ever loved.
          Home.
        </motion.p>
        <div className="flex items-center gap-3 text-[10px] mono text-white/35 uppercase tracking-[0.35em]">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-25%" }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
            style={{ transformOrigin: "right" }}
            className="block h-px w-12 bg-white/25"
          />
          <span>Interlude · Deep Field</span>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-25%" }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
            style={{ transformOrigin: "left" }}
            className="block h-px w-12 bg-white/25"
          />
        </div>
      </motion.div>
    </section>
  );
}
