"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import type { HomeCopy } from "@/lib/home";

const KEY = "aoixsy-intro-seen";

/**
 * Short counter intro (about 1.3 s), shown once per browser session.
 * Calls onDone when the page can start its own entrance.
 */
export function IntroLoader({
  c,
  onDone,
}: {
  c: HomeCopy["intro"];
  onDone: () => void;
}) {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(KEY) === "1";
    } catch {}
    if (seen || reduce) {
      setShow(false);
      onDone();
      return;
    }

    const duration = 1300;
    const start = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        try {
          sessionStorage.setItem(KEY, "1");
        } catch {}
        setTimeout(() => {
          setShow(false);
          onDone();
        }, 180);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          style={{ clipPath: "inset(0 0 0% 0)" }}
          className="fixed inset-0 z-[80] flex flex-col justify-between bg-foreground px-5 py-6 text-background sm:px-8"
          aria-hidden
          suppressHydrationWarning
        >
          {/* Hide at once on repeat visits, before React loads */}
          <script
            dangerouslySetInnerHTML={{
              __html: `try{if(sessionStorage.getItem("${KEY}")==="1"||matchMedia("(prefers-reduced-motion: reduce)").matches){document.currentScript.parentElement.style.display="none"}}catch(e){}`,
            }}
          />
          <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
            <span>AoiXsy — {c.name}</span>
            <span>{c.loading}</span>
          </div>
          <div className="flex items-end justify-between">
            <Image
              src="/logo-mark.png"
              alt=""
              width={56}
              height={56}
              priority
              className="h-12 w-12 sm:h-14 sm:w-14"
            />
            <span className="font-display text-[22vw] font-semibold leading-[0.8] tracking-[-0.05em] tabular-nums sm:text-[14vw]">
              {String(count).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
