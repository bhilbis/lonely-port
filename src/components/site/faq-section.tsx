"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { HomeCopy } from "@/lib/home";

export function FaqSection({ c }: { c: HomeCopy["faq"] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="relative px-5 py-16 sm:px-8 lg:px-10 lg:py-24">
      <div className="grid gap-6 border-t border-border pt-10 md:grid-cols-[minmax(180px,0.3fr)_1fr] md:gap-10">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          (04) {c.kicker}
        </h2>
        <ul>
          {c.items.map((item, i) => {
            const isOpen = open === i;
            return (
              <li key={i} className="border-b border-border first:-mt-5">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full cursor-pointer items-baseline gap-4 py-5 text-left"
                >
                  <span className="font-mono text-[11px] text-muted-foreground">
                    0{i + 1}
                  </span>
                  <span className="flex-1 text-lg font-medium tracking-tight transition-colors group-hover:text-brand sm:text-2xl">
                    {item.question}
                  </span>
                  <span
                    aria-hidden
                    className="relative h-3 w-3 shrink-0 self-center"
                  >
                    <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-current" />
                    <span
                      className={`absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-current transition-transform duration-300 ${
                        isOpen ? "scale-y-0" : "scale-y-100"
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 pl-8 text-[15px] leading-relaxed text-muted-foreground sm:pl-9">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
