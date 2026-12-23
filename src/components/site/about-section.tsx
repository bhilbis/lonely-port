"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { achievements, capabilities, experience, techMarquee } from "@/lib/data";

const statement =
  "I started writing code in 2022 and never really stopped. Today I build the whole thing: the interface people touch, the API behind it, and the database that remembers it all. I care about clean code, layouts that hold up on any screen, and backends that keep working when nobody is watching.";

function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

function RevealStatement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });
  const words = statement.split(" ");
  return (
    <p
      ref={ref}
      className="font-display text-[clamp(1.75rem,4.2vw,4rem)] font-medium leading-[1.08] tracking-[-0.035em]"
    >
      {words.map((w, i) => (
        <Word
          key={`${w}-${i}`}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
        >
          {w}
        </Word>
      ))}
    </p>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 border-t border-border py-10 md:grid-cols-[minmax(180px,0.3fr)_1fr] md:gap-10">
      <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {label}
      </h3>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

function Row({
  left,
  title,
  sub,
  right,
}: {
  left: string;
  title: string;
  sub?: string;
  right?: string;
}) {
  return (
    <motion.li
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group grid grid-cols-[4.5rem_1fr] gap-x-4 gap-y-1 border-b border-border py-5 first:pt-0 last:border-b-0 sm:grid-cols-[7.5rem_1fr_auto] sm:items-baseline"
    >
      <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">
        {left}
      </span>
      <div className="min-w-0">
        <p className="text-lg font-medium tracking-tight sm:text-xl">{title}</p>
        {sub && (
          <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">
            {sub}
          </p>
        )}
      </div>
      {right && (
        <span className="col-start-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground sm:col-start-3 sm:text-right">
          {right}
        </span>
      )}
    </motion.li>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative px-5 pb-16 pt-28 sm:px-8 lg:px-10 lg:pt-40">
      <div className="grid gap-10 lg:grid-cols-[minmax(180px,0.3fr)_1fr] lg:gap-10">
        <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          (03) About
        </h2>
        <RevealStatement />
      </div>

      <div className="mt-24 lg:mt-36">
        <Block label="What I do">
          <ul>
            {capabilities.map((c, i) => (
              <Row
                key={c.title}
                left={`0${i + 1}`}
                title={c.title}
                sub={c.description}
              />
            ))}
          </ul>
        </Block>

        <Block label="Experience">
          <ul>
            {experience.map((e) => (
              <Row
                key={e.title}
                left={e.year.replace(" — ", "–")}
                title={`${e.title}`}
                sub={e.description}
                right={e.org}
              />
            ))}
          </ul>
        </Block>

        <Block label="Certificates">
          <ul>
            {achievements.map((a) => (
              <Row
                key={a.title}
                left={a.date.split(" — ")[0]}
                title={a.title}
                right={a.org}
              />
            ))}
          </ul>
        </Block>

        <Block label="Daily tools">
          <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
            {techMarquee.map((t, i) => (
              <li key={t} className="flex items-baseline gap-3">
                <span className="transition-colors hover:text-brand">{t}</span>
                {i < techMarquee.length - 1 && (
                  <span aria-hidden className="text-muted-foreground/50">/</span>
                )}
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </section>
  );
}
