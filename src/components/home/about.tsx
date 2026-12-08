"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import { Award, Briefcase, Clock, Globe2, Terminal } from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { KineticText } from "@/components/ui/kinetic-text";
import { achievements, experience, interests } from "@/lib/data";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<"journey" | "credentials">("journey");
  const [timeStr, setTimeStr] = useState("--:--:--");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const gridY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  useEffect(() => {
    const tick = () => {
      setTimeStr(
        new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative scroll-mt-24 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              About
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              <KineticText
                words={[
                  { text: "Flexsy" },
                  { text: "Bilbis" },
                  { text: "Triwibowo", highlight: true },
                ]}
              />
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            Full-stack developer focused on clean code, responsive UI, and
            reliable backend systems.
          </p>
        </motion.div>

        {/* Bento Grid with subtle scroll parallax */}
        <motion.div
          style={{ y: gridY }}
          className="grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {/* Card 1: Bio (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="md:col-span-2"
          >
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1 font-mono text-[11px] text-sky-400">
                    <Terminal className="h-3.5 w-3.5" />
                    <span>AoiXsy</span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                    From UI details to database schemas.
                  </h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    I started coding in 2022 at SMKN 1 Purwosari and interned as
                    a Frontend Developer at 3PM Solutions. Today I work across
                    the stack—building Next.js interfaces, Laravel APIs, and
                    Flutter mobile apps.
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {interests.map((item) => {
                    const Icon = item.icon;
                    return (
                      <span
                        key={item.title}
                        className="inline-flex items-center gap-1.5 rounded-full border border-border/70 bg-background/60 px-3 py-1.5 text-xs font-medium text-foreground/85 transition-colors hover:border-sky-400/40"
                      >
                        <Icon className="h-3.5 w-3.5 text-sky-400" />
                        <span>{item.title}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 2: Location & Clock (1 col) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            <SpotlightCard
              spotlightColor="rgba(16, 185, 129, 0.14)"
              className="h-full p-6 sm:p-8"
            >
              <div className="flex h-full flex-col justify-between gap-6">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    <Globe2 className="h-3.5 w-3.5 text-emerald-400" />
                    Location
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-400">
                    Remote Ready
                  </span>
                </div>

                <div>
                  <p className="font-display text-2xl font-bold">
                    East Java, ID 🇮🇩
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Available for remote collaboration across timezones.
                  </p>
                </div>

                <div className="rounded-xl border border-border/70 bg-background/60 p-3.5">
                  <div className="flex items-center justify-between font-mono text-[11px] text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <Clock className="h-3 w-3 text-emerald-400" />
                      LOCAL TIME (WIB)
                    </span>
                    <span>UTC+7</span>
                  </div>
                  <p className="mt-1 font-mono text-xl font-semibold tracking-wider text-foreground">
                    {timeStr}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 3: Stack Matrix (1 col) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="flex h-full flex-col justify-between gap-5">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Stack
                  </span>
                  <h3 className="font-display mt-2 text-xl font-bold">
                    Core Tools
                  </h3>
                </div>

                <div className="space-y-3.5 text-xs">
                  <div>
                    <p className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-sky-400">
                      Frontend &amp; Motion
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["Next.js", "React", "TypeScript", "Tailwind", "GSAP", "Motion"].map(
                        (t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border/70 bg-background/60 px-2 py-1 font-mono text-[11px]"
                          >
                            {t}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                  <div>
                    <p className="mb-1.5 font-mono text-[10px] uppercase tracking-widest text-emerald-400">
                      Backend &amp; Mobile
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["Laravel", "Node.js", "MySQL", "Flutter", "Firebase"].map(
                        (t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border/70 bg-background/60 px-2 py-1 font-mono text-[11px]"
                          >
                            {t}
                          </span>
                        )
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Card 4: Experience & Credentials (2 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="md:col-span-2"
          >
            <SpotlightCard className="h-full p-6 sm:p-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <h3 className="font-display text-xl font-bold">
                  {activeTab === "journey" ? "Experience" : "Certifications"}
                </h3>

                <div className="relative inline-flex rounded-full border border-border/80 bg-background/70 p-1">
                  {(
                    [
                      { id: "journey", label: "Experience", icon: Briefcase },
                      { id: "credentials", label: "Certifications", icon: Award },
                    ] as const
                  ).map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          active
                            ? "text-background"
                            : "text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="aboutTabIndicator"
                            transition={{
                              type: "spring",
                              stiffness: 380,
                              damping: 30,
                            }}
                            className="absolute inset-0 -z-10 rounded-full bg-foreground"
                          />
                        )}
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {activeTab === "journey" ? (
                  <motion.div
                    key="journey"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3"
                  >
                    {experience.map((exp, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-1 rounded-xl border border-border/60 bg-background/40 p-4 transition-colors hover:border-sky-400/30 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h4 className="font-semibold text-foreground">
                              {exp.title}
                            </h4>
                            <span className="text-xs text-sky-400">
                              @ {exp.org}
                            </span>
                          </div>
                          <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {exp.description}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                          {exp.year}
                        </span>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key="credentials"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.22 }}
                    className="grid gap-3 sm:grid-cols-2"
                  >
                    {achievements.map((ach, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col justify-between rounded-xl border border-border/60 bg-background/40 p-4 transition-colors hover:border-emerald-400/30"
                      >
                        <div>
                          <h4 className="text-sm font-semibold leading-snug text-foreground">
                            {ach.title}
                          </h4>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {ach.org}
                          </p>
                        </div>
                        <div className="mt-3 flex items-center justify-between border-t border-border/50 pt-2.5 font-mono text-[10px] text-muted-foreground">
                          <span>{ach.date}</span>
                          <span className="text-emerald-400">
                            {ach.credential}
                          </span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </SpotlightCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
