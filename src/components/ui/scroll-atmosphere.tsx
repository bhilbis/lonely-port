"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

export function ScrollAtmosphere() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Parallax drifts for background depth while scrolling
  const orbY = useTransform(smoothProgress, [0, 1], ["-10vh", "75vh"]);
  const orbX = useTransform(smoothProgress, [0, 0.5, 1], ["15vw", "-20vw", "20vw"]);
  const orbScale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.25, 0.9]);

  const watermarkX1 = useTransform(smoothProgress, [0, 1], ["8%", "-28%"]);
  const watermarkX2 = useTransform(smoothProgress, [0, 1], ["-22%", "14%"]);
  const railHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <>
      {/* Scroll-reactive ambient light & kinetic watermark */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <motion.div
          style={{ x: orbX, y: orbY, scale: orbScale }}
          className="absolute left-1/2 top-0 h-[440px] w-[440px] -translate-x-1/2 rounded-full bg-sky-500/10 blur-[120px] dark:bg-sky-400/[0.09]"
        />

        {/* Subtle kinetic background typography moving with scroll */}
        <motion.div
          style={{ x: watermarkX1 }}
          className="font-display absolute top-[32vh] whitespace-nowrap text-[14vw] font-extrabold uppercase tracking-tighter text-foreground/[0.024] dark:text-white/[0.028] select-none"
        >
          AoiXsy • Full-Stack • Next.js • Laravel •
        </motion.div>

        <motion.div
          style={{ x: watermarkX2 }}
          className="font-display absolute top-[68vh] whitespace-nowrap text-[12vw] font-extrabold uppercase tracking-tighter text-foreground/[0.02] dark:text-white/[0.024] select-none"
        >
          Web • Mobile • Flutter • Motion •
        </motion.div>
      </div>

      {/* Minimalist vertical scroll rail on desktop */}
      <div
        aria-hidden
        className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/50 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-border/60">
          <motion.div
            style={{ height: railHeight }}
            className="w-full rounded-full bg-gradient-to-b from-sky-400 to-emerald-400"
          />
        </div>
      </div>
    </>
  );
}
