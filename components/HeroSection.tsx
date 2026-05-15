"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  MotionValue,
} from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ───────────────── Particle layer ───────────────── */

interface ParticleData {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  depth: number;
}

function makeParticles(n: number): ParticleData[] {
  return Array.from({ length: n }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 62,
    size: Math.random() * 1.8 + 0.4,
    duration: Math.random() * 7 + 6,
    delay: Math.random() * 6,
    depth: Math.random() * 0.7 + 0.3,
  }));
}

function Particle({
  data,
  mouseX,
  mouseY,
}: {
  data: ParticleData;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}) {
  const px = useTransform(mouseX, [-1, 1], [-9 * data.depth, 9 * data.depth]);
  const py = useTransform(mouseY, [-1, 1], [-9 * data.depth, 9 * data.depth]);

  return (
    <motion.div
      style={{ left: `${data.x}%`, top: `${data.y}%`, x: px, y: py }}
      className="absolute pointer-events-none"
    >
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{
          duration: data.duration,
          repeat: Infinity,
          delay: data.delay,
          ease: "easeInOut",
        }}
        style={{
          width: `${data.size}px`,
          height: `${data.size}px`,
          opacity: 0.3 + data.depth * 0.5,
          boxShadow: `0 0 ${data.size * 3}px rgba(180, 220, 255, ${data.depth * 0.6})`,
        }}
        className="rounded-full bg-white"
      />
    </motion.div>
  );
}

/* ───────────────── Hero ───────────────── */

export default function HeroSection() {
  const [mounted, setMounted] = useState(false);
  const particles = useMemo(() => makeParticles(40), []);
  const sectionRef = useRef<HTMLElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 28, mass: 0.7 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 28, mass: 0.7 });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseX.set((e.clientX / window.innerWidth - 0.5) * 2);
      mouseY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-dvh flex items-center justify-center px-6 pt-24 pb-16"
    >
      {/* ── Earth — horizon positioned in the lower frame so it reads as gigantic ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ y: bgY, scale: 1.16 }}
      >
        <Image
          src="/images/earth-hero.jpg"
          alt="Earth from orbit"
          fill
          priority
          sizes="100vw"
          quality={95}
          style={{ objectFit: "cover", objectPosition: "center 68%" }}
        />
      </motion.div>

      {/* ── Deep space veil — draws the upper sky toward black so stars and headline emerge ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(3,5,18,0.74) 0%, rgba(3,5,18,0.40) 22%, rgba(3,5,18,0.10) 44%, transparent 60%)",
        }}
      />

      {/* ── Rayleigh scatter — the thin bright-blue atmosphere arc at the Earth's limb ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 200% 26% at 50% 114%, rgba(115,200,255,0.50) 0%, rgba(72,158,255,0.28) 26%, rgba(42,112,232,0.13) 46%, transparent 62%)",
        }}
      />

      {/* ── Outer atmospheric haze — wider, softer scatter band beneath the limb ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 260% 44% at 50% 120%, rgba(59,130,246,0.22) 0%, rgba(28,76,200,0.10) 36%, transparent 56%)",
        }}
      />

      {/* ── Particles — debris/stars in the deep space zone above the horizon ── */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((p) => (
            <Particle key={p.id} data={p} mouseX={smoothX} mouseY={smoothY} />
          ))}
        </div>
      )}

      {/* ── Cinematic vignette ── */}
      <div className="hero-vignette" />

      {/* ── Bottom section fade — dissolves into the next section with no hard edge ── */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          height: "52%",
          background:
            "linear-gradient(to bottom, transparent 0%, rgba(10,22,48,0.22) 14%, rgba(7,14,34,0.50) 34%, rgba(5,9,24,0.78) 56%, rgba(5,6,18,0.94) 78%, #050510 100%)",
          zIndex: 5,
        }}
      />

      {/* ── Mission designation (top-left) ── */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
        className="absolute top-24 left-6 md:left-12 z-10 hidden sm:flex items-center gap-3 text-[10px] mono text-white/40 uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
        <span>MSN-001 · SOL · 2026</span>
      </motion.div>

      {/* ── Coordinates (top-right) ── */}
      <motion.div
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.2, ease: EASE, delay: 0.6 }}
        className="absolute top-24 right-6 md:right-12 z-10 hidden sm:block text-[10px] mono text-white/40 uppercase text-right"
      >
        <div>51.47°N · 0.45°W</div>
        <div className="text-white/25">ORBIT · 408 KM</div>
      </motion.div>

      {/* ── Main content ── */}
      <div className="relative z-10 max-w-4xl flex flex-col items-center text-center gap-7">
        <motion.span
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.8 }}
          className="text-xs mono text-blue-300/70 uppercase tracking-[0.35em]"
        >
          ── 13.8 Billion Years · One Voyage ──
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: EASE, delay: 1 }}
          className="text-6xl md:text-8xl lg:text-9xl font-light tracking-tight leading-[0.95] text-white"
          style={{
            letterSpacing: "-0.04em",
            textShadow:
              "0 2px 32px rgba(0,0,0,0.70), 0 0 80px rgba(4,12,36,0.55)",
          }}
        >
          <span className="block">The</span>
          <span
            className="block text-gradient italic font-serif font-light"
            style={{ letterSpacing: "-0.05em" }}
          >
            Infinite
          </span>
          <span className="block">Unknown</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 1.4 }}
          className="max-w-md text-base md:text-lg text-white/60 leading-[1.7] font-light"
        >
          We came from stardust. Tonight, we follow it home.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: EASE, delay: 1.7 }}
          className="flex items-center gap-3 mt-2"
        >
          <motion.a
            href="#moon-orbit"
            whileHover={{ scale: 1.04, boxShadow: "0 0 50px rgba(59,130,246,0.6)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="px-8 py-3.5 rounded-full bg-white text-black font-medium text-sm cursor-pointer"
            style={{ boxShadow: "0 0 30px rgba(255,255,255,0.25)" }}
          >
            Begin the Voyage
          </motion.a>
        </motion.div>
      </div>

      {/* ── Scroll hint (bottom-center) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3"
      >
        <span className="text-[10px] mono text-white/30 uppercase tracking-[0.3em]">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 10, 0], opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-linear-to-b from-white/50 to-transparent"
        />
      </motion.div>

      {/* ── Live indicator (bottom-right) ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.4 }}
        className="absolute bottom-8 right-6 md:right-12 z-10 hidden md:flex items-center gap-2 text-[10px] mono text-white/30 uppercase"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
        <span>Live Transmission</span>
      </motion.div>
    </section>
  );
}
