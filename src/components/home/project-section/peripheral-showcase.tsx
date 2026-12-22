"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Image from "next/image";
import { PhoneFrame } from "./device-frames";

/**
 * Three real screens from the Peripheral Flutter app (captured in an
 * iPhone 12 Pro viewport). The side phones fan out as the section scrolls
 * in; the middle one steps through the app's screens.
 */

const screens = [
  { id: "home", label: "Home" },
  { id: "detail", label: "Product" },
  { id: "cart", label: "Cart" },
  { id: "favorites", label: "Favorites" },
  { id: "login", label: "Login" },
  { id: "signup", label: "Sign up" },
] as const;

type ScreenId = (typeof screens)[number]["id"];

const src = (id: string) => `/projects/peripheral/${id}.webp`;
const AUTO_MS = 3400;

export function PeripheralShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.35 });
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState<ScreenId>("home");
  const [auto, setAuto] = useState(true);

  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ["start end", "center center"],
  });
  const spread = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.4 });

  const sideX = useTransform(spread, [0, 1], [0, 64]);
  const leftX = useTransform(sideX, (v) => `${-v}%`);
  const rightX = useTransform(sideX, (v) => `${v}%`);
  const leftRotate = useTransform(spread, [0, 1], [0, -7]);
  const rightRotate = useTransform(spread, [0, 1], [0, 7]);
  const sideY = useTransform(spread, [0, 1], [0, 28]);
  const centerScale = useTransform(spread, [0, 1], [0.92, 1]);
  const centerY = useTransform(spread, [0, 1], [40, 0]);

  useEffect(() => {
    if (!auto || !inView || reduceMotion) return;
    const timer = setTimeout(() => {
      const idx = screens.findIndex((s) => s.id === active);
      setActive(screens[(idx + 1) % screens.length].id);
    }, AUTO_MS);
    return () => clearTimeout(timer);
  }, [active, auto, inView, reduceMotion]);

  const staticPose = reduceMotion ?? false;

  return (
    <div ref={rootRef} className="w-full">
      <div className="relative mx-auto h-[400px] w-full max-w-[560px] sm:h-[520px]">
        {/* Left: onboarding */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            style={
              staticPose
                ? { x: "-64%", rotate: -7, y: 28 }
                : { x: leftX, rotate: leftRotate, y: sideY }
            }
            className="w-[34%] max-w-[200px] opacity-95"
          >
            <PhoneFrame src={src("welcome")} alt="Peripheral welcome screen" />
          </motion.div>
        </div>

        {/* Right: product detail */}
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            style={
              staticPose
                ? { x: "64%", rotate: 7, y: 28 }
                : { x: rightX, rotate: rightRotate, y: sideY }
            }
            className="w-[34%] max-w-[200px] opacity-95"
          >
            <PhoneFrame src={src("detail")} alt="Peripheral product detail screen" />
          </motion.div>
        </div>

        {/* Center: steps through the app */}
        <div className="absolute inset-0 z-10 flex items-center justify-center">
          <motion.div
            style={staticPose ? undefined : { scale: centerScale, y: centerY }}
            className="relative w-[40%] max-w-[240px]"
          >
            <div className="relative aspect-[600/1298] w-full rounded-[2.4rem] bg-[#0b0c10] p-[7px] shadow-[0_50px_90px_-30px_rgba(10,12,18,0.6)] ring-1 ring-black/20 dark:ring-white/15">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-white">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={src(active)}
                      alt={`Peripheral ${active} screen`}
                      fill
                      sizes="(max-width: 768px) 40vw, 240px"
                      className="object-cover object-top"
                      draggable={false}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Screen picker */}
      <div
        className="mt-6 flex flex-wrap justify-center gap-1.5"
        role="tablist"
        aria-label="Peripheral app screens"
      >
        {screens.map((s) => {
          const on = s.id === active;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => {
                setAuto(false);
                setActive(s.id);
              }}
              className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] transition-colors ${
                on
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground"
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
