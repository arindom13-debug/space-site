"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

// Six distinct irregular polygon silhouettes — each reads as a different rock shape
const SHAPES = [
  "polygon(25% 0%, 75% 5%, 100% 30%, 95% 70%, 70% 100%, 30% 95%, 0% 65%, 5% 25%)",
  "polygon(50% 0%, 88% 14%, 100% 52%, 78% 92%, 44% 100%, 10% 82%, 0% 44%, 18% 10%)",
  "polygon(30% 0%, 72% 6%, 96% 36%, 100% 66%, 64% 100%, 24% 96%, 0% 62%, 4% 28%)",
  "polygon(44% 0%, 92% 18%, 100% 56%, 74% 100%, 28% 96%, 4% 72%, 0% 34%, 18% 4%)",
  "polygon(18% 4%, 64% 0%, 100% 24%, 92% 62%, 70% 96%, 24% 100%, 0% 72%, 8% 24%)",
  "polygon(36% 0%, 82% 8%, 100% 46%, 84% 86%, 48% 100%, 14% 88%, 0% 50%, 14% 10%)",
];

// Muted grey-brown asteroid tones — no saturated colour
const TONES = [
  [165, 158, 150],
  [148, 140, 132],
  [128, 120, 114],
  [182, 174, 164],
  [112, 106, 100],
];

interface Rock {
  id: number;
  x: number;
  y: number;
  size: number;
  shape: string;
  r: number;
  g: number;
  b: number;
  opacity: number;
  floatDuration: number;
  floatDelay: number;
  floatRange: number;
  rotateDuration: number;
  rotateStart: number;
  rotateDir: 1 | -1;
}

function makeRocks(count: number): Rock[] {
  return Array.from({ length: count }, (_, i) => {
    const tone = TONES[Math.floor(Math.random() * TONES.length)];
    return {
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 15 + 3,
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      r: tone[0],
      g: tone[1],
      b: tone[2],
      opacity: Math.random() * 0.20 + 0.07,
      floatDuration: Math.random() * 12 + 14,
      floatDelay: Math.random() * 8,
      floatRange: Math.random() * 12 + 5,
      rotateDuration: Math.random() * 35 + 22,
      rotateStart: Math.random() * 360,
      rotateDir: Math.random() > 0.5 ? 1 : -1,
    };
  });
}

export default function FloatingRocks({ count = 22, zIndex = 5 }: { count?: number; zIndex?: number }) {
  const rocks = useMemo(() => makeRocks(count), [count]);

  return (
    <div
      aria-hidden
      className="absolute inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex }}
    >
      {rocks.map((rock) => (
        <motion.div
          key={rock.id}
          style={{ position: "absolute", left: `${rock.x}%`, top: `${rock.y}%` }}
          animate={{ y: [-rock.floatRange / 2, rock.floatRange / 2, -rock.floatRange / 2] }}
          transition={{
            duration: rock.floatDuration,
            repeat: Infinity,
            delay: rock.floatDelay,
            ease: "easeInOut",
          }}
        >
          <motion.div
            style={{
              width: `${rock.size}px`,
              height: `${rock.size}px`,
              clipPath: rock.shape,
              background: `rgba(${rock.r}, ${rock.g}, ${rock.b}, ${rock.opacity})`,
              rotate: rock.rotateStart,
            }}
            animate={{ rotate: rock.rotateStart + rock.rotateDir * 360 }}
            transition={{
              duration: rock.rotateDuration,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
