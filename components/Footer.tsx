"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

const footerLinks = [
  { label: "Opening", href: "#home" },
  { label: "Moon Orbit", href: "#moon-orbit" },
  { label: "Solar System", href: "#solar-system" },
  { label: "Looking Back", href: "#frame" },
  { label: "Deep Field", href: "#deep-space" },
  { label: "Stellar Nursery", href: "#gold-nebula" },
  { label: "Onward", href: "#begin" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Atmospheric separator — gradient line, not a hard border */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px pointer-events-none"
        style={{
          background:
            "linear-gradient(to right, transparent 0%, rgba(255,255,255,0.07) 25%, rgba(255,255,255,0.10) 50%, rgba(255,255,255,0.07) 75%, transparent 100%)",
        }}
      />

      {/* Subtle ambient bloom — keeps the footer in the same cosmic register as the page above */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-50 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(20,35,90,0.12) 0%, transparent 100%)",
        }}
      />

      <div className="relative px-6 md:px-12 pt-14 pb-12">
        <div className="max-w-7xl mx-auto">

          {/* Main row */}
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">

            {/* Wordmark + mission telemetry */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, ease: EASE }}
              className="flex flex-col gap-3"
            >
              <a
                href="#home"
                className="font-serif italic text-white/88 text-3xl tracking-tight hover:text-white transition-colors duration-300"
                style={{ letterSpacing: "-0.02em" }}
              >
                SpaceVision
              </a>
              <div className="flex flex-col gap-1.5">
                <span className="text-[10px] mono text-white/32 uppercase tracking-[0.35em]">
                  51.47°N · 0.45°W · Orbit 408 KM
                </span>
                <div className="flex items-center gap-2">
                  <span className="w-1 h-1 rounded-full bg-blue-400/45" />
                  <span className="text-[9px] mono text-white/18 uppercase tracking-[0.3em]">
                    MSN-001 · Active · Sol
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Nav links */}
            <motion.nav
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.1 }}
              className="flex flex-wrap items-start gap-x-8 gap-y-3"
            >
              {footerLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[10px] mono text-white/38 uppercase tracking-[0.3em] hover:text-white/72 transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </motion.nav>

            {/* Return to opening + imprint */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
              className="flex flex-col gap-4 md:items-end"
            >
              <a
                href="#home"
                className="group flex items-center gap-2 text-[10px] mono text-white/32 uppercase tracking-[0.3em] hover:text-white/65 transition-colors duration-300"
              >
                <span>Return to Opening</span>
                <motion.span
                  whileHover={{ y: -2 }}
                  className="inline-block transition-transform duration-200"
                >
                  ↑
                </motion.span>
              </a>
            </motion.div>
          </div>

          {/* Bottom rule + imprint */}
          <div
            className="mt-12 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
            style={{
              borderTop:
                "1px solid rgba(255,255,255,0.05)",
            }}
          >
            <span className="text-[9px] mono text-white/20 uppercase tracking-[0.35em]">
              © 2026 — A Quiet Voyage
            </span>
            <span className="text-[9px] mono text-white/24 uppercase tracking-[0.35em]">
              SpaceVision Atelier · MMXXVI
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
