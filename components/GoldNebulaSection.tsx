"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function GoldNebulaSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 62,
    damping: 26,
    mass: 0.5,
  });

  const imageY = useTransform(smooth, [0, 1], ["0%", "-6%"]);
  const textOpacity = useTransform(smooth, [0, 0.18, 0.74, 1], [0, 1, 1, 0]);
  const textY = useTransform(smooth, [0, 1], [30, -20]);
  const telemetryOpacity = useTransform(smooth, [0, 0.16, 0.72, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="gold-nebula"
      className="relative min-h-[130vh] flex items-center justify-center overflow-hidden"
    >
      {/* Gold nebula — full-bleed, slow parallax */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: imageY, scale: 1.14 }}
      >
        <Image
          src="/images/gold-nebula.png"
          alt="A golden nebula — a stellar nursery burning with ancient light"
          fill
          sizes="100vw"
          quality={95}
          style={{ objectFit: "cover", objectPosition: "center 50%" }}
        />
      </motion.div>

      {/* Warm amber veil — unifies the gold tones with the page */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(18, 10, 2, 0.32)", zIndex: 2 }}
      />

      {/* Radial shadow behind text */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 78% 52% at 50% 50%, rgba(4, 2, 0, 0.58) 0%, transparent 70%)",
          zIndex: 3,
        }}
      />

      {/* Top entry — picks up from DeepSpaceSection's bottom fade */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 pointer-events-none"
        style={{
          height: "44vh",
          background:
            "linear-gradient(to bottom, #050510 0%, rgba(5,5,16,0.90) 20%, rgba(5,5,16,0.42) 52%, transparent 100%)",
          zIndex: 6,
        }}
      />

      {/* Cinematic vignette */}
      <div className="hero-vignette" style={{ zIndex: 4 }} />

      {/* Telemetry — top-right */}
      <motion.div
        style={{ opacity: telemetryOpacity }}
        className="absolute top-[16%] right-6 md:right-12 z-10 hidden sm:block text-[10px] mono text-white/28 uppercase text-right"
      >
        <div>Nebula · NGC-7293</div>
        <div className="text-white/16">Stellar Nursery · Active</div>
      </motion.div>

      {/* Designation — top-left */}
      <motion.div
        style={{ opacity: telemetryOpacity }}
        className="absolute top-[16%] left-6 md:left-12 z-10 hidden sm:flex items-center gap-3 text-[10px] mono text-white/28 uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400/50" />
        <span>T+ ∞ · Where Stars Are Born</span>
      </motion.div>

      {/* Main text */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-2xl px-6 flex flex-col items-center text-center gap-8"
      >
        <span className="text-[10px] mono text-amber-300/50 uppercase tracking-[0.42em]">
          ── Stellar Nursery ──
        </span>

        <motion.h2
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE }}
          className="font-serif italic font-light text-white text-4xl md:text-5xl lg:text-[3.5rem] leading-[1.08]"
          style={{
            letterSpacing: "-0.03em",
            textShadow: "0 2px 42px rgba(0,0,0,0.82)",
          }}
        >
          Every atom in your body
          <br />
          was forged in a fire
          <br />
          like this one.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.18 }}
          className="text-white/64 text-base md:text-lg leading-[1.88] font-light max-w-lg"
          style={{ textShadow: "0 1px 14px rgba(0,0,0,0.62)" }}
        >
          You are not separate from the cosmos. You are made of it. The iron in
          your blood, the calcium in your bones, the oxygen in every breath —
          all of it born in the collapse of ancient stars. We did not come into
          the universe. We came out of it.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.4 }}
          className="w-10 h-px bg-amber-300/25"
          style={{ transformOrigin: "center" }}
        />
      </motion.div>

      {/* Bottom fade — dissolves into ClosingSection */}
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
