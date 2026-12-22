"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { PhoneFrame, Stage, StageControls, StageTab } from "./frames";

/**
 * Real screens of the Peripheral Flutter app (captured at iPhone 12 Pro
 * size). Phones are sized by the Stage's height, so the screens keep their
 * own proportions and never get squeezed.
 *  - phones: one large phone that slides between screens
 *  - tablet/desktop: three phones side by side, the middle one active
 */

const screens = [
  { id: "welcome", label: "Welcome" },
  { id: "home", label: "Home" },
  { id: "detail", label: "Product" },
  { id: "cart", label: "Cart" },
  { id: "favorites", label: "Favorites" },
  { id: "login", label: "Login" },
] as const;

const src = (id: string) => `/projects/peripheral/${id}.webp`;
const AUTO_MS = 3600;

export function PeripheralShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.4 });
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(1);
  const [dir, setDir] = useState(1);
  const [auto, setAuto] = useState(true);

  const running = auto && inView && !reduceMotion;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => {
      setDir(1);
      setIndex((i) => (i + 1) % screens.length);
    }, AUTO_MS);
    return () => clearTimeout(timer);
  }, [index, running]);

  const pick = (i: number) => {
    setAuto(false);
    setDir(i >= index ? 1 : -1);
    setIndex(i);
  };

  const prev = (index - 1 + screens.length) % screens.length;
  const next = (index + 1) % screens.length;
  const current = screens[index];

  return (
    <div ref={rootRef} className="w-full">
      <Stage>
        {/* screen name, large, behind the phones */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden px-4 pb-3 sm:px-6 sm:pb-4">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={current.id}
              initial={{ y: "100%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-100%" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-[15vw] font-semibold leading-[0.85] tracking-[-0.04em] text-foreground/[0.07] sm:text-[11vw] lg:text-[7.5vw]"
              aria-hidden
            >
              {current.label}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* phones: one on small screens */}
        <div className="absolute inset-0 flex items-center justify-center sm:hidden">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            <motion.div
              key={current.id}
              custom={dir}
              initial={{ x: dir > 0 ? "70%" : "-70%", opacity: 0, rotate: dir > 0 ? 4 : -4 }}
              animate={{ x: "0%", opacity: 1, rotate: 0 }}
              exit={{ x: dir > 0 ? "-70%" : "70%", opacity: 0, rotate: dir > 0 ? -4 : 4 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-[88%] items-center"
            >
              <PhoneFrame
                src={src(current.id)}
                alt={`Peripheral app, ${current.label} screen`}
                className="h-full"
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* phones: three on larger screens */}
        <div className="absolute inset-0 hidden items-center justify-center gap-[3.5%] sm:flex">
          {[prev, index, next].map((i, slot) => {
            const s = screens[i];
            const center = slot === 1;
            return (
              <motion.button
                key={s.id}
                layout
                type="button"
                onClick={() => pick(i)}
                aria-label={`Show ${s.label} screen`}
                transition={{ layout: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }}
                animate={{
                  y: center ? "-3%" : "4%",
                  opacity: center ? 1 : 0.55,
                  scale: center ? 1 : 0.92,
                }}
                className="flex h-[min(84%,60cqw)] cursor-pointer items-center"
              >
                <PhoneFrame
                  src={src(s.id)}
                  alt={`Peripheral app, ${s.label} screen`}
                  className="h-full"
                  sizes="(max-width: 1024px) 26vw, 300px"
                />
              </motion.button>
            );
          })}
        </div>

        {running && (
          <motion.span
            key={current.id}
            aria-hidden
            className="absolute bottom-0 left-0 h-[2px] bg-brand"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: AUTO_MS / 1000, ease: "linear" }}
          />
        )}
      </Stage>

      <StageControls note="Real screens · Flutter build">
        {screens.map((s, i) => (
          <StageTab key={s.id} active={i === index} onClick={() => pick(i)}>
            {s.label}
          </StageTab>
        ))}
      </StageControls>
    </div>
  );
}
