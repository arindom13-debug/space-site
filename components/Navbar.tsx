"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const navLinks = [
  { label: "I · Opening", href: "#home", id: "home" },
  { label: "II · Moon Orbit", href: "#moon-orbit", id: "moon-orbit" },
  { label: "III · Solar System", href: "#solar-system", id: "solar-system" },
  { label: "IV · Looking Back", href: "#frame", id: "frame" },
  { label: "V · Deep Field", href: "#deep-space", id: "deep-space" },
  { label: "VI · Stellar Nursery", href: "#gold-nebula", id: "gold-nebula" },
  { label: "VII · Onward", href: "#begin", id: "begin" },
];

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observers = navLinks.map(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const obs = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActiveSection(id); },
        { rootMargin: "-38% 0px -38% 0px" }
      );
      obs.observe(el);
      return obs;
    });
    return () => observers.forEach((obs) => obs?.disconnect());
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.4 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-[background-color,backdrop-filter,border-color] duration-500 ${
          scrolled
            ? "backdrop-blur-md border-b border-white/6"
            : "bg-transparent border-b border-transparent"
        }`}
        style={{
          backgroundColor: scrolled ? "rgba(5,6,16,0.58)" : "transparent",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <a href="#home" className="flex items-baseline gap-2 group">
            <span
              className="font-serif italic text-white/90 text-xl tracking-tight group-hover:text-white transition-colors duration-300"
              style={{ letterSpacing: "-0.02em" }}
            >
              SpaceVision
            </span>
            <span className="text-[9px] mono text-white/28 uppercase tracking-[0.3em] hidden sm:inline">
              ° 26
            </span>
          </a>

          {/* Chapter index — desktop */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative text-[10px] mono uppercase tracking-[0.25em] transition-colors duration-300 cursor-pointer pb-0.5 ${
                      isActive
                        ? "text-white/90"
                        : "text-white/38 hover:text-white/72"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute -bottom-px left-0 right-0 h-px bg-white/35"
                        transition={{ duration: 0.45, ease: EASE }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right cluster */}
          <div className="flex items-center gap-5">
            <div className="hidden md:flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400/80 animate-pulse" />
              <span className="text-[10px] mono text-white/35 uppercase tracking-[0.25em]">
                Transmitting
              </span>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label="Toggle navigation"
              className="md:hidden relative flex flex-col justify-center items-center gap-1.25 w-8 h-8"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="block w-5 h-px bg-white/70 origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="block w-5 h-px bg-white/70"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.3, ease: EASE }}
                className="block w-5 h-px bg-white/70 origin-center"
              />
            </button>
          </div>
        </div>

        {/* Scroll progress — thin line at the bottom of the nav bar */}
        <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: "rgba(255,255,255,0.04)" }}>
          <motion.div
            className="h-full"
            style={{
              width: progressWidth,
              background: "linear-gradient(to right, rgba(59,130,246,0.55), rgba(139,92,246,0.45))",
            }}
          />
        </div>
      </motion.nav>

      {/* Mobile full-screen menu */}
      <motion.div
        initial={false}
        animate={
          menuOpen
            ? { opacity: 1, pointerEvents: "auto" as const }
            : { opacity: 0, pointerEvents: "none" as const }
        }
        transition={{ duration: 0.38, ease: EASE }}
        className="fixed inset-0 z-40 flex flex-col items-center justify-center"
        style={{
          backgroundColor: "rgba(4,5,16,0.97)",
          backdropFilter: "blur(14px)",
          WebkitBackdropFilter: "blur(14px)",
        }}
      >
        <ul className="flex flex-col items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.li
              key={link.href}
              initial={false}
              animate={
                menuOpen
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 14 }
              }
              transition={{
                duration: 0.45,
                ease: EASE,
                delay: menuOpen ? 0.06 * i : 0,
              }}
            >
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={`text-[11px] mono uppercase tracking-[0.45em] transition-colors duration-300 ${
                  activeSection === link.id
                    ? "text-white/90"
                    : "text-white/45 hover:text-white/80"
                }`}
              >
                {link.label}
              </a>
            </motion.li>
          ))}
        </ul>

        <div className="absolute bottom-12 flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-red-400/60 animate-pulse" />
          <span className="text-[9px] mono text-white/22 uppercase tracking-[0.3em]">
            Live Transmission
          </span>
        </div>
      </motion.div>
    </>
  );
}
