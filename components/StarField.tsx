"use client";

import { useEffect, useState } from "react";

interface Star {
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
  tint: string;
  glow: number;
  layer: "far" | "mid" | "near";
}

interface LayerOpts {
  count: number;
  layer: "far" | "mid" | "near";
  sizeMin: number;
  sizeMax: number;
  durationMin: number;
  durationMax: number;
  glow: number;
  tints: string[];
}

function generateLayer(opts: LayerOpts): Star[] {
  return Array.from({ length: opts.count }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * (opts.sizeMax - opts.sizeMin) + opts.sizeMin,
    delay: Math.random() * 6,
    duration:
      Math.random() * (opts.durationMax - opts.durationMin) + opts.durationMin,
    tint: opts.tints[Math.floor(Math.random() * opts.tints.length)],
    glow: opts.glow,
    layer: opts.layer,
  }));
}

const TWINKLE_BY_LAYER: Record<Star["layer"], string> = {
  far: "twinkle-far",
  mid: "twinkle",
  near: "twinkle-near",
};

const DRIFT_BY_LAYER: Record<Star["layer"], string> = {
  far: "star-drift-far 160s ease-in-out infinite",
  mid: "star-drift-mid 110s ease-in-out infinite",
  near: "star-drift-near 70s ease-in-out infinite",
};

export default function StarField() {
  const [stars, setStars] = useState<Star[]>([]);

  useEffect(() => {
    const far = generateLayer({
      count: 130,
      layer: "far",
      sizeMin: 0.3,
      sizeMax: 0.9,
      durationMin: 6,
      durationMax: 11,
      glow: 0,
      tints: ["255,255,255", "220,230,255"],
    });
    const mid = generateLayer({
      count: 65,
      layer: "mid",
      sizeMin: 0.9,
      sizeMax: 1.7,
      durationMin: 4,
      durationMax: 7,
      glow: 2,
      tints: ["255,255,255", "210,225,255", "240,235,220"],
    });
    const near = generateLayer({
      count: 22,
      layer: "near",
      sizeMin: 1.7,
      sizeMax: 2.6,
      durationMin: 3,
      durationMax: 5,
      glow: 4,
      tints: ["255,255,255", "200,220,255", "255,240,220"],
    });
    setStars([...far, ...mid, ...near]);
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden -z-10"
      aria-hidden="true"
    >
      {/* ── Cosmic atmosphere — full-page wash that lives behind everything ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 100% 70% at 50% 25%, rgba(20, 30, 80, 0.18) 0%, rgba(10, 14, 40, 0.06) 45%, transparent 75%)",
        }}
      />

      {/* ── Slow drifting halo — an off-screen sun catching different angles ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 40% at 32% 38%, rgba(70, 100, 200, 0.07) 0%, transparent 65%)",
          animation: "halo-drift 100s ease-in-out infinite",
          willChange: "transform, opacity",
        }}
      />

      {/* ── Ambient nebula blobs ── */}
      <div
        className="absolute top-1/4 left-1/4 w-[680px] h-[680px] rounded-full opacity-[0.10]"
        style={{
          background: "radial-gradient(circle, #3B82F6, transparent 70%)",
          animation: "float-blob 20s ease-in-out infinite",
          filter: "blur(28px)",
        }}
      />
      <div
        className="absolute bottom-1/3 right-1/4 w-[540px] h-[540px] rounded-full opacity-[0.075]"
        style={{
          background: "radial-gradient(circle, #8B5CF6, transparent 70%)",
          animation: "float-blob 24s ease-in-out infinite reverse",
          filter: "blur(28px)",
        }}
      />
      <div
        className="absolute top-2/3 left-1/2 w-[420px] h-[420px] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, #6FAEFF, transparent 70%)",
          animation: "float-blob 30s ease-in-out infinite",
          filter: "blur(28px)",
        }}
      />

      {/* ── Stars — three drifting parallax layers ── */}
      {(["far", "mid", "near"] as const).map((layer) => (
        <div
          key={layer}
          className="absolute inset-0"
          style={{
            animation: DRIFT_BY_LAYER[layer],
            willChange: "transform",
          }}
        >
          {stars
            .filter((s) => s.layer === layer)
            .map((star, i) => (
              <div
                key={`${layer}-${i}`}
                className="absolute rounded-full"
                style={{
                  left: `${star.x}%`,
                  top: `${star.y}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  backgroundColor: `rgba(${star.tint}, 1)`,
                  animation: `${TWINKLE_BY_LAYER[layer]} ${star.duration}s ease-in-out ${star.delay}s infinite`,
                  boxShadow:
                    star.glow > 0
                      ? `0 0 ${star.size * star.glow}px rgba(${star.tint}, 0.6)`
                      : "none",
                  willChange: layer === "near" ? "opacity, transform" : "opacity",
                }}
              />
            ))}
        </div>
      ))}
    </div>
  );
}
