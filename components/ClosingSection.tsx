"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

const EASE = [0.16, 1, 0.3, 1] as const;

export default function ClosingSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    mass: 0.4,
  });

  // Sun rises across the section — capped so it stays below the text zone
  const sunY = useTransform(smooth, [0, 1], [380, -160]);
  const sunScale = useTransform(smooth, [0, 1], [0.85, 1.15]);
  const sunOpacity = useTransform(smooth, [0, 0.15, 1], [0, 1, 1]);

  // Earth limb crests very slightly as we scroll
  const limbY = useTransform(smooth, [0, 1], [30, -50]);

  // Lens ray sweeps horizontally
  const rayOpacity = useTransform(smooth, [0, 0.4, 0.8, 1], [0, 0.6, 1, 0.7]);

  // Stars at horizon get a soft fade-in
  const textY = useTransform(smooth, [0, 1], [40, -20]);

  // Photo parallax — Earth drifts upward as we scroll through
  const imageY = useTransform(smooth, [0, 1], ["0%", "-8%"]);

  return (
    <section
      ref={ref}
      id="begin"
      className="relative min-h-[140vh] flex items-center justify-center px-6 md:px-12 overflow-hidden"
    >
      {/* Earth photo — positioned to show Earth near top, deep space below */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: imageY, scale: 1.12 }}
      >
        <Image
          src="/images/earth-hero.jpg"
          alt="Earth from orbit"
          fill
          sizes="100vw"
          quality={95}
          style={{ objectFit: "cover", objectPosition: "center 18%" }}
        />
      </motion.div>

      {/* Heavy dark veil — makes this read as deep space, not a Hero repeat */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{ background: "rgba(3,5,16,0.72)", zIndex: 1 }}
      />

      {/* Top entry gradient — arrives from GoldNebulaSection's dark exit */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-[22vh] pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3,5,15,0.92) 0%, transparent 100%)",
        }}
      />

      {/* Deep cosmic background */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(20, 30, 80, 0.16) 0%, transparent 65%)",
        }}
      />

      {/* The Sun — rising from below, capped below the text block */}
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[18%] pointer-events-none">
        <motion.div
          style={{ y: sunY, scale: sunScale, opacity: sunOpacity }}
        >
          <div className="sun-core" />
        </motion.div>
      </div>

      {/* Horizontal lens ray — long thin streak from the sun */}
      <motion.div
        style={{ opacity: rayOpacity }}
        className="absolute inset-0 pointer-events-none flex items-center"
      >
        <div className="sun-flare-ray w-full h-[4px]" />
        <div
          className="sun-flare-ray absolute left-0 right-0"
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent 0%, rgba(255, 240, 200, 0.55) 50%, transparent 100%)",
            filter: "blur(0.6px)",
          }}
        />
      </motion.div>

      {/* Earth limb arc — the planet's curve dominating the bottom of the frame */}
      <div
        className="absolute left-1/2 -translate-x-1/2 bottom-0 pointer-events-none"
        aria-hidden
      >
        <motion.div style={{ y: limbY }} className="relative">
          <div
            style={{
              position: "absolute",
              bottom: "-58vw",
              left: "-90vw",
              width: "180vw",
              height: "180vw",
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 50% 30%, rgba(30, 80, 180, 0.55) 0%, rgba(10, 40, 110, 0.35) 18%, rgba(4, 10, 40, 0.85) 38%, #03060f 50%)",
              boxShadow:
                "0 -20px 80px rgba(80, 175, 255, 0.18), 0 -60px 240px rgba(59, 130, 246, 0.10)",
            }}
          />
          {/* Bright atmospheric ring on the limb */}
          <div
            style={{
              position: "absolute",
              bottom: "-58vw",
              left: "-90vw",
              width: "180vw",
              height: "180vw",
              borderRadius: "50%",
              background:
                "radial-gradient(circle at 50% 30%, transparent 48%, rgba(180, 235, 255, 0.55) 49.5%, rgba(110, 200, 255, 0.30) 50.5%, rgba(59, 130, 246, 0.10) 53%, transparent 60%)",
              filter: "blur(4px)",
              mixBlendMode: "screen",
            }}
          />
        </motion.div>
      </div>

      {/* Mission designation, top-left */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1.2, ease: EASE }}
        className="absolute top-10 left-6 md:left-12 z-10 hidden sm:flex items-center gap-3 text-[10px] mono text-white/35 uppercase tracking-[0.3em]"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400/80 animate-pulse" />
        <span>MSN-001 · Sunrise · Sol</span>
      </motion.div>

      {/* Coordinate, bottom-right */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-15%" }}
        transition={{ duration: 1.6, ease: EASE, delay: 0.3 }}
        className="absolute top-10 right-6 md:right-12 z-10 hidden sm:block text-[10px] mono text-white/30 uppercase tracking-[0.3em] text-right"
      >
        <div>T+ 00:00:00</div>
        <div className="text-white/20">Outbound · Sol-001</div>
      </motion.div>

      {/* Center column — text now plays a supporting role */}
      <motion.div
        style={{ y: textY }}
        className="relative max-w-2xl mx-auto flex flex-col items-center text-center gap-12 z-10"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-20%" }}
          transition={{ duration: 1.6, ease: EASE }}
          className="flex items-center gap-5 text-[10px] mono text-white/45 uppercase tracking-[0.4em]"
        >
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
            style={{ transformOrigin: "right" }}
            className="block h-px w-14 bg-white/30"
          />
          <span>The Voyage</span>
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: "-20%" }}
            transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
            style={{ transformOrigin: "left" }}
            className="block h-px w-14 bg-white/30"
          />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 2, ease: EASE, delay: 0.3 }}
          className="font-serif italic font-light text-white text-6xl md:text-8xl lg:text-9xl leading-[0.9] select-none"
          style={{
            letterSpacing: "-0.05em",
            textShadow: "0 4px 60px rgba(0,0,0,0.55)",
          }}
        >
          Onward.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.65 }}
          className="text-white/55 text-base md:text-lg leading-[1.7] font-light max-w-md"
        >
          We were born on a single blue world. The rest of the universe is
          still waiting.
        </motion.p>

        {/* Mission stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.6, ease: EASE, delay: 0.8 }}
          className="w-full max-w-lg"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.07)",
            borderBottom: "1px solid rgba(255,255,255,0.07)",
          }}
        >
          <div className="grid grid-cols-3">
            {[
              { value: "1", label: "Blue world" },
              { value: "8", label: "Planets surveyed" },
              { value: "13.8B", label: "Years of light" },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-15%" }}
                transition={{ duration: 1.2, ease: EASE, delay: 0.9 + 0.12 * i }}
                className="flex flex-col items-center gap-1.5 py-6"
                style={{
                  borderRight: i < 2 ? "1px solid rgba(255,255,255,0.07)" : undefined,
                }}
              >
                <span
                  className="font-serif italic font-light text-white/90 text-2xl md:text-3xl"
                  style={{ letterSpacing: "-0.03em" }}
                >
                  {stat.value}
                </span>
                <span className="text-[9px] mono text-white/30 uppercase tracking-[0.35em]">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.a
          href="#home"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-15%" }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.95 }}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          className="inline-flex items-center gap-3 px-10 py-4 rounded-full bg-white text-black text-[11px] mono uppercase tracking-[0.28em] font-medium cursor-pointer"
          style={{ boxShadow: "0 0 60px rgba(255,255,255,0.22)" }}
        >
          <span>Open the Door</span>
          <span className="text-black/60">→</span>
        </motion.a>

        {/* Pale blue dot — Earth receding behind us */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 2.4, ease: EASE, delay: 1.2 }}
          className="flex flex-col items-center gap-3 pb-4"
        >
          <div className="pale-blue-dot" />
          <span className="text-[9px] mono text-white/25 uppercase tracking-[0.35em]">
            Home · 408 km below
          </span>
        </motion.div>
      </motion.div>
    </section>
  );
}
