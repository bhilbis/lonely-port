"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { KineticText } from "@/components/ui/kinetic-text";
import { capabilities } from "@/lib/data";

export function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const cardsY = useTransform(scrollYProgress, [0, 1], [28, -28]);

  return (
    <section
      ref={sectionRef}
      id="capabilities"
      className="relative scroll-mt-24 py-20 sm:py-24"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.55 }}
          className="mb-10 max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
            Capabilities
          </span>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            <KineticText
              words={[{ text: "What" }, { text: "I" }, { text: "do.", highlight: true }]}
            />
          </h2>
        </motion.div>

        <motion.div style={{ y: cardsY }} className="grid gap-4 md:grid-cols-3">
          {capabilities.map((cap, idx) => {
            const Icon = cap.icon;
            return (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-background/70 text-sky-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-xl font-bold">
                    {cap.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted-foreground">
                    {cap.description}
                  </p>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
