"use client";

import React, { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * A line that runs down the page and is drawn as the visitor scrolls, with a
 * dot at the reading position. It only uses empty space: the page gutter on
 * phones, and the gap between the label and content columns from md up, which
 * it reaches by following the first section's top rule.
 *
 * Markup it looks for inside `children`:
 *   data-thread-bend  element whose top edge the line follows to the right
 *   data-thread-col   content column; the line runs in the gap to its left
 *   data-thread-node  gets a stop on the line, next to its first text line
 *
 * The section holding the last passed stop gets `data-current`.
 * With reduced motion the whole line is shown and nothing travels.
 */

const RADIUS = 18;
/** Scroll distance before and after the bend that is used to travel it. */
const EASE_IN = 150;

interface Shape {
  w: number;
  h: number;
  d: string;
  nodes: { x: number; y: number; at: number }[];
}

export function ScrollThread({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<SVGPathElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const nodeRefs = useRef<(SVGCircleElement | null)[]>([]);
  const lengthAt = useRef<(y: number) => number>((y) => y);
  const nodeEls = useRef<HTMLElement[]>([]);
  const [shape, setShape] = useState<Shape | null>(null);
  const reduceMotion = useReducedMotion();

  // Measure the layout and lay the path through its empty space.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const measure = () => {
      const box = root.getBoundingClientRect();
      const bend = root.querySelector<HTMLElement>("[data-thread-bend]");
      const col = root.querySelector<HTMLElement>("[data-thread-col]");
      if (!bend || !col) return;

      const w = box.width;
      const h = box.height;
      const rule = bend.getBoundingClientRect();
      const gutter = rule.left - box.left;
      const x0 = gutter / 2;
      const colLeft = col.getBoundingClientRect().left - box.left;
      const twoColumns = colLeft - gutter > 60;
      const x1 = twoColumns ? colLeft - 20 : x0;
      const y0 = rule.top - box.top + 0.5;
      const r = RADIUS;

      let d = `M${x0} 0V${h}`;
      let extra = 0;
      if (twoColumns) {
        d =
          `M${x0} 0V${y0 - r}A${r} ${r} 0 0 0 ${x0 + r} ${y0}` +
          `H${x1 - r}A${r} ${r} 0 0 1 ${x1} ${y0 + r}V${h}`;
        // Path length minus height gained, for everything below the bend.
        extra = Math.PI * r + (x1 - x0 - 2 * r) - 2 * r;
        const a = y0 - r - EASE_IN;
        const b = y0 + r + EASE_IN;
        lengthAt.current = (y) =>
          y <= a ? y : y >= b ? y + extra : a + ((y - a) / (b - a)) * (b + extra - a);
      } else {
        lengthAt.current = (y) => y;
      }

      nodeEls.current = [...root.querySelectorAll<HTMLElement>("[data-thread-node]")];
      const nodes = nodeEls.current.map((el) => {
        const top = el.getBoundingClientRect().top - box.top;
        const line = parseFloat(getComputedStyle(el).lineHeight) || 24;
        const y = top + line / 2;
        return { x: x1, y, at: y + extra };
      });
      setShape({ w, h, d, nodes });
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    // Fonts change line heights without always changing the page height.
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  // Follow the scroll position.
  useEffect(() => {
    const root = rootRef.current;
    const fill = fillRef.current;
    if (!root || !fill || !shape) return;

    const total = fill.getTotalLength();
    let current = -1;
    let frame = 0;
    let last = 0;

    /** The dot sits high on screen at the top of the page and low at the end. */
    const target = () => {
      const vh = window.innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const y = vh * (0.24 + 0.5 * p) - root.getBoundingClientRect().top;
      return Math.min(total, lengthAt.current(Math.min(shape.h, Math.max(0, y))));
    };

    const paint = (len: number) => {
      const drawn = reduceMotion ? total : len;
      fill.style.strokeDashoffset = String(total - drawn);
      const pt = fill.getPointAtLength(len);
      headRef.current?.setAttribute("transform", `translate(${pt.x} ${pt.y})`);

      let section: Element | null = null;
      shape.nodes.forEach((n, i) => {
        const on = len >= n.at - 1;
        nodeRefs.current[i]?.toggleAttribute("data-on", on);
        const el = nodeEls.current[i];
        el?.toggleAttribute("data-on", on);
        if (on) section = el?.closest("section") ?? null;
      });
      root.querySelectorAll("section[data-current]").forEach((s) => {
        if (s !== section) s.removeAttribute("data-current");
      });
      (section as Element | null)?.setAttribute("data-current", "");
    };

    const tick = (now: number) => {
      const to = target();
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      const next =
        reduceMotion || current < 0 ? to : current + (to - current) * (1 - Math.exp(-dt / 90));
      current = Math.abs(to - next) < 0.4 ? to : next;
      paint(current);
      frame = current === to ? 0 : requestAnimationFrame(tick);
    };
    const wake = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };

    fill.style.strokeDasharray = String(total);
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [shape, reduceMotion]);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      {shape && (
        <svg
          aria-hidden
          data-scroll-thread
          width={shape.w}
          height={shape.h}
          fill="none"
          className="pointer-events-none absolute left-0 top-0"
        >
          <path d={shape.d} className="stroke-foreground/20" />
          <path ref={fillRef} d={shape.d} className="stroke-brand" strokeWidth={2} />
          {shape.nodes.map((n, i) => (
            <circle
              key={i}
              ref={(el) => {
                nodeRefs.current[i] = el;
              }}
              cx={n.x}
              cy={n.y}
              r={4}
              strokeWidth={1.5}
              className="fill-background stroke-foreground/35 transition-colors duration-300 data-[on]:fill-brand data-[on]:stroke-brand"
            />
          ))}
          {!reduceMotion && (
            <g ref={headRef}>
              <circle r={9} className="fill-brand/25" />
              <circle r={5} className="fill-brand" />
            </g>
          )}
        </svg>
      )}
      {children}
    </div>
  );
}
