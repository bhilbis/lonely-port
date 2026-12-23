"use client";

import React, { useEffect, useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useLenis } from "@/lib/hooks/use-lenis-scroll";
import { scrollToHash } from "./scroll-to";

const lines = ["Flexsy", "Bilbis"];

// Variable axes of Bricolage Grotesque used by the name
const W_MIN = 260;
const W_MAX = 800;
const WD_MIN = 75;
const WD_MAX = 100;

/**
 * The name is set in a variable font. Each letter's weight and width follow
 * the pointer (thin and narrow far away, heavy and wide close by). On touch
 * screens a slow wave runs through the letters instead.
 */
export function Hero({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const lettersRef = useRef<HTMLSpanElement[]>([]);
  const reduceMotion = useReducedMotion();
  const lenis = useLenis();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const line1X = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const line2X = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (reduceMotion) return;
    const letters = lettersRef.current.filter(Boolean);
    if (!letters.length) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    const current = letters.map(() => 0.5);
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };
    const onLeave = () => {
      pointer.active = false;
    };
    if (fine) {
      window.addEventListener("pointermove", onMove, { passive: true });
      document.addEventListener("pointerleave", onLeave);
    }

    const start = performance.now();
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      // Skip the work while the hero is scrolled away
      if (window.scrollY > window.innerHeight * 1.1) return;
      const t = (now - start) / 1000;
      letters.forEach((el, i) => {
        let target: number;
        if (fine && pointer.active) {
          const r = el.getBoundingClientRect();
          const dx = pointer.x - (r.left + r.width / 2);
          const dy = pointer.y - (r.top + r.height / 2);
          const d = Math.hypot(dx, dy);
          const reach = Math.max(window.innerWidth * 0.28, 260);
          target = Math.max(0, 1 - d / reach);
        } else {
          // idle wave
          target = 0.5 + 0.32 * Math.sin(t * 1.4 - i * 0.55);
        }
        current[i] += (target - current[i]) * 0.12;
        const k = current[i];
        const wght = W_MIN + (W_MAX - W_MIN) * k;
        const wdth = WD_MIN + (WD_MAX - WD_MIN) * k;
        el.style.fontVariationSettings = `"wght" ${wght.toFixed(0)}, "wdth" ${wdth.toFixed(1)}`;
      });
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduceMotion]);

  let letterIndex = -1;

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden px-5 pb-8 pt-24 sm:px-8 sm:pt-28"
    >
      {/* meta row */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mx-auto grid w-full max-w-[1600px] grid-cols-[1fr_auto] gap-4 border-t border-border pt-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground md:grid-cols-4"
      >
        <p>
          <span className="text-brand">(01)</span> Portfolio
          <br />© 2022 — 2026
        </p>
        <p className="hidden md:block">
          Full-stack developer
          <br />
          Web & mobile
        </p>
        <p className="hidden md:block">
          Next.js · Laravel
          <br />
          Flutter
        </p>
        <p className="text-right">
          <span className="inline-flex items-center gap-2 text-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Open to work
          </span>
          <br />
          Freelance & full-time
        </p>
      </motion.div>

      {/* name */}
      <motion.h1
        style={{ opacity: fade }}
        className="mx-auto my-auto flex w-full max-w-[1600px] select-none flex-col py-10 font-display leading-[0.82] tracking-[-0.045em] text-[min(38vw,22svh)] sm:py-6 md:flex-row md:justify-between md:gap-[0.12em] md:text-[min(22vw,38svh,24rem)]"
      >
        <span className="sr-only">
          Flexsy Bilbis, full-stack software developer
        </span>
        {lines.map((word, li) => (
          <React.Fragment key={word}>
          {li > 0 && " "}
          <motion.span
            style={{ x: li === 0 ? line1X : line2X }}
            className={`flex ${li === 1 ? "justify-end" : ""} md:justify-start`}
            aria-hidden
          >
            {word.split("").map((ch, ci) => {
              letterIndex += 1;
              const idx = letterIndex;
              return (
                <span key={`${ch}-${ci}`} className="inline-block overflow-hidden pb-[0.06em]">
                  <motion.span
                    ref={(el) => {
                      if (el) lettersRef.current[idx] = el;
                    }}
                    initial={{ y: "110%" }}
                    animate={ready ? { y: "0%" } : {}}
                    transition={{
                      duration: 1,
                      delay: 0.08 + idx * 0.045,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block will-change-transform"
                    style={{ fontVariationSettings: `"wght" 530, "wdth" 87.5` }}
                  >
                    {ch}
                  </motion.span>
                </span>
              );
            })}
          </motion.span>
          </React.Fragment>
        ))}
      </motion.h1>

      {/* bottom row */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={ready ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto grid w-full max-w-[1600px] gap-6 md:grid-cols-12 md:items-end"
      >
        <p className="text-balance text-lg leading-snug md:col-span-6 md:text-2xl">
          I build web apps with Next.js & Laravel and mobile apps with Flutter,
          from the <em className="font-serif text-[1.08em] italic">first sketch</em> to
          the database behind it.
        </p>
        <div className="flex items-end justify-between md:col-span-6 md:justify-end md:gap-10">
          <p className="font-mono text-[11px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
            Flexsy Bilbis Triwibowo
            <br />
            a.k.a. AoiXsy
          </p>
          <a
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToHash(lenis, "#work");
            }}
            className="group flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-foreground/25 transition-colors hover:border-brand hover:bg-brand hover:text-brand-foreground"
            aria-label="Scroll to work"
          >
            <span className="font-mono text-lg transition-transform duration-300 group-hover:translate-y-0.5">
              ↓
            </span>
          </a>
        </div>
      </motion.div>
    </section>
  );
}
