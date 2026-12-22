"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Scroll progress rail on the right edge (desktop only).
 * The old glow orb and giant background words were removed so the
 * content and the project demos carry the page.
 */
export function ScrollAtmosphere() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });
  const railHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
    >
      <span className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground/50 [writing-mode:vertical-rl]">
        Scroll
      </span>
      <div className="relative h-28 w-[2px] overflow-hidden rounded-full bg-border/60">
        <motion.div style={{ height: railHeight }} className="w-full rounded-full bg-brand" />
      </div>
    </div>
  );
}
