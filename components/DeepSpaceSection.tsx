"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function DeepSpaceSection() {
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

  // scale: 1.14 gives 7% buffer — safely covers the 6% y movement
  const imageY = useTransform(smooth, [0, 1], ["0%", "-6%"]);
  const textOpacity = useTransform(smooth, [0, 0.18, 0.74, 1], [0, 1, 1, 0]);
  const textY = useTransform(smooth, [0, 1], [30, -20]);
  const telemetryOpacity = useTransform(smooth, [0, 0.16, 0.72, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={ref}
      id="deep-space"
      className="relative min-h-[130vh] flex items-center justify-center overflow-hidden"
    >
      {/* Nebula — full-bleed, slow parallax */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: imageY, scale: 1.14 }}
      >
        <Image
          src="/images/purple-nebula.png"
          alt="A deep-field nebula — the birthplace of stars"
          fill
          priority
          sizes="100vw"
          quality={95}
          style={{ objectFit: "cover", objectPosition: "center 50%" }}
        />
      </motion.div>

      {/* Dark veil — keeps image in the same dark register as the page */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(3,4,14,0.28)", zIndex: 2 }}
      />

      {/* Radial shadow behind text — typography always readable */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 78% 52% at 50% 50%, rgba(0,2,12,0.55) 0%, transparent 70%)",
          zIndex: 3,
        }}
      />

      {/* Top entry — picks up from FrameSection's bottom fade */}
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
        <div>Deep Field · NGC-1977</div>
        <div className="text-white/16">13.8 Billion Years · Active</div>
      </motion.div>

      {/* Designation — top-left */}
      <motion.div
        style={{ opacity: telemetryOpacity }}
        className="absolute top-[16%] left-6 md:left-12 z-10 hidden sm:flex items-center gap-3 text-[10px] mono text-white/28 uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
        <span>T+ ∞ · Beyond the Map</span>
      </motion.div>

      {/* Main text — centered, emotional, cinematic */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-2xl px-6 flex flex-col items-center text-center gap-8"
      >
        <span className="text-[10px] mono text-white/38 uppercase tracking-[0.42em]">
          ── Deep Field ──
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
          Beyond the edge
          <br />
          of everything
          <br />
          we have named.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.18 }}
          className="text-white/64 text-base md:text-lg leading-[1.88] font-light max-w-lg"
          style={{ textShadow: "0 1px 14px rgba(0,0,0,0.62)" }}
        >
          For most of human history, this was as far as imagination could
          reach — a darkness full of questions, a silence full of possibility.
          Now we have seen the nurseries of stars, the collision of galaxies,
          light that travelled thirteen billion years to find us. And still,
          the universe is almost entirely unknown. That is not a failure.
          That is the invitation.
        </motion.p>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 1.8, ease: EASE, delay: 0.4 }}
          className="w-10 h-px bg-white/18"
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
