"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { Lang } from "@/lib/paths";
import { PhoneFrame, Stage, StageControls, StageTab } from "./frames";

/**
 * Real screens of the Peripheral Flutter app (captured at iPhone 12 Pro
 * size). Phones are sized by the Stage's height, so the screens keep their
 * own proportions and never get squeezed.
 *  - phones: one large phone, the neighbours wait just outside the Stage
 *  - tablet/desktop: three phones side by side, the middle one active
 *
 * All phones stay mounted on one looping track and only their transform and
 * opacity change. Swapping them in and out made each new screen start as an
 * empty white frame until its image was decoded, which read as a blink.
 */

const screens = [
  { id: "welcome", label: { en: "Welcome", id: "Pembuka" } },
  { id: "home", label: { en: "Home", id: "Beranda" } },
  { id: "detail", label: { en: "Product", id: "Produk" } },
  { id: "cart", label: { en: "Cart", id: "Keranjang" } },
  { id: "favorites", label: { en: "Favorites", id: "Favorit" } },
  { id: "login", label: { en: "Login", id: "Masuk" } },
] as const;

const copy = {
  en: {
    note: "Real screens · Flutter build",
    show: (name: string) => `Show ${name} screen`,
    alt: (name: string) => `Peripheral app, ${name} screen`,
  },
  id: {
    note: "Layar asli · Aplikasi Flutter",
    show: (name: string) => `Tampilkan layar ${name}`,
    alt: (name: string) => `Aplikasi Peripheral, layar ${name}`,
  },
};

const COUNT = screens.length;
const HALF = COUNT / 2;
const AUTO_MS = 3600;
const EASE = [0.32, 0.72, 0, 1] as const;

/** Signed distance from the centre on the loop, from -HALF up to HALF. */
const wrap = (d: number) => ((((d + HALF) % COUNT) + COUNT) % COUNT) - HALF;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function TrackPhone({
  screen,
  lang,
  i,
  position,
  offset,
  eager,
  onPick,
}: {
  screen: (typeof screens)[number];
  lang: Lang;
  i: number;
  position: MotionValue<number>;
  offset: number;
  eager: boolean;
  onPick: () => void;
}) {
  // --step, --rise and --dim are set on the track, so the layout follows CSS
  // breakpoints and there is a single set of phones for every screen size.
  const transform = useTransform(position, (p) => {
    const o = wrap(i - p);
    const side = clamp01(Math.abs(o));
    return `translate3d(calc(-50% + ${o.toFixed(4)} * var(--step)), calc(-50% + ${(
      side * 7 -
      3
    ).toFixed(3)}% * var(--rise)), 0) scale(${(1 - side * 0.08).toFixed(4)})`;
  });
  // Fully faded before the loop wraps, so the jump to the other end is never seen.
  const opacity = useTransform(position, (p) => {
    const o = Math.abs(wrap(i - p));
    return `calc((1 - ${clamp01(o).toFixed(4)} * var(--dim)) * ${clamp01(
      (1.8 - o) / 0.7
    ).toFixed(4)})`;
  });
  const reachable = Math.abs(offset) <= 1;

  return (
    <motion.button
      type="button"
      onClick={onPick}
      aria-label={copy[lang].show(screen.label[lang])}
      aria-hidden={!reachable}
      tabIndex={reachable ? undefined : -1}
      style={{ transform, opacity }}
      className="absolute left-1/2 top-1/2 h-[88%] cursor-pointer will-change-transform sm:h-[min(84%,60cqw)]"
    >
      <PhoneFrame
        src={`/projects/peripheral/${screen.id}.webp`}
        alt={copy[lang].alt(screen.label[lang])}
        className="h-full"
        sizes="(max-width: 640px) 60vw, (max-width: 1024px) 26vw, 300px"
        loading={eager ? "eager" : "lazy"}
      />
    </motion.button>
  );
}

export function PeripheralShowcase({ lang = "en" }: { lang?: Lang }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { amount: 0.4 });
  // Fetch every screen shortly before the section arrives.
  const near = useInView(rootRef, { once: true, margin: "600px" });
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(1);
  const [auto, setAuto] = useState(true);
  // Unwrapped position: it keeps counting up or down, so the track always
  // travels the short way and a tap mid-slide continues from where it is.
  const target = useRef(1);
  const position = useMotionValue(1);

  const running = auto && inView && !reduceMotion;

  const moveBy = (delta: number) => {
    if (!delta) return;
    target.current += delta;
    setIndex(((target.current % COUNT) + COUNT) % COUNT);
    if (reduceMotion) position.set(target.current);
    else animate(position, target.current, { duration: 0.7, ease: EASE });
  };

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => moveBy(1), AUTO_MS);
    return () => clearTimeout(timer);
    // moveBy only touches refs, motion values and setters
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, running]);

  const pick = (i: number) => {
    setAuto(false);
    moveBy(wrap(i - index));
  };

  const current = screens[index];

  return (
    <div ref={rootRef} className="w-full">
      <Stage>
        {/* screen name, large, behind the phones */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 grid overflow-hidden px-4 pb-3 *:[grid-area:1/1] sm:px-6 sm:pb-4">
          <AnimatePresence initial={false}>
            <motion.p
              key={current.id}
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              exit={{ y: "-110%" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="font-display text-[15vw] font-semibold leading-[0.85] tracking-[-0.04em] text-foreground/[0.07] sm:text-[11vw] lg:text-[7.5vw]"
              aria-hidden
            >
              {current.label[lang]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* one track: neighbours sit off-stage on phones, beside it from sm up */}
        <div className="absolute inset-0 [--dim:0] [--rise:0] [--step:150%] sm:[--dim:0.45] sm:[--rise:1] sm:[--step:calc(100%+3.5cqw)]">
          {screens.map((s, i) => (
            <TrackPhone
              key={s.id}
              screen={s}
              lang={lang}
              i={i}
              position={position}
              offset={wrap(i - index)}
              eager={near}
              onPick={() => pick(i)}
            />
          ))}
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

      <StageControls note={copy[lang].note}>
        {screens.map((s, i) => (
          <StageTab key={s.id} active={i === index} onClick={() => pick(i)}>
            {s.label[lang]}
          </StageTab>
        ))}
      </StageControls>
    </div>
  );
}
