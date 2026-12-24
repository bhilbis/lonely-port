"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { allProjects, socialLinks, type ProjectItem } from "@/lib/data";
import type { HomeCopy } from "@/lib/home";
import type { Lang } from "@/lib/paths";
import { AoivestShowcase } from "./aoivest-showcase";
import { TicketingDemo } from "./ticketing-demo";
import { PeripheralShowcase } from "./peripheral-showcase";

function Showcase({ id, lang }: { id: string; lang: Lang }) {
  if (id === "aoivest") return <AoivestShowcase lang={lang} />;
  if (id === "ticketing-app") return <TicketingDemo lang={lang} />;
  return <PeripheralShowcase lang={lang} />;
}

type WorkProps = { lang: Lang; c: HomeCopy };

const projectLink = "group inline-flex items-center gap-2";
const projectLinkText =
  "border-b border-foreground/30 pb-0.5 transition-colors group-hover:border-brand group-hover:text-brand";

const pad = (n: number) => String(n).padStart(2, "0");

function ProjectHead({ project, n }: { project: ProjectItem; n: number }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4 border-b border-border pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>
          {pad(n)} / {pad(allProjects.length)}
        </span>
        <span>{project.year}</span>
      </div>

      <h3 className="font-display mt-5 text-[clamp(2.6rem,5vw,4.6rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
        {project.title}
      </h3>
      <p className="mt-2 font-serif text-xl italic text-muted-foreground sm:text-2xl">
        {project.subtitle}
      </p>
    </div>
  );
}

function ProjectBody({ project, t }: { project: ProjectItem; t: HomeCopy["work"] }) {
  return (
    <div className="flex flex-1 flex-col">
      <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-foreground/80 lg:[@media(max-height:700px)]:line-clamp-4">
        {project.description}
      </p>

      <ul className="mt-6 space-y-2.5 border-t border-border pt-5 lg:[@media(max-height:820px)]:hidden">
        {project.highlights.map((h, i) => (
          <li key={h} className="flex gap-3 text-sm leading-snug">
            <span className="mt-[3px] font-mono text-[10px] text-brand">
              {pad(i + 1)}
            </span>
            <span className="text-foreground/80">{h}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <p className="font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-muted-foreground">
          {project.role} — {project.tech.join(" · ")}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm font-medium">
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-brand px-5 text-brand-foreground transition-opacity hover:opacity-90"
            >
              {t.open} {new URL(project.demoUrl).host}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
          {project.caseStudyUrl && (
            <Link href={project.caseStudyUrl} className={projectLink}>
              <span className={projectLinkText}>{t.readCase}</span>
            </Link>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className={projectLink}
            >
              <span className={projectLinkText}>{t.source}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectInfo({
  project,
  n,
  t,
}: {
  project: ProjectItem;
  n: number;
  t: HomeCopy["work"];
}) {
  return (
    <div className="flex h-full flex-col">
      <ProjectHead project={project} n={n} />
      <ProjectBody project={project} t={t} />
    </div>
  );
}

function WorkIntro({ t }: { t: HomeCopy["work"] }) {
  return (
    <div className="flex h-full flex-col justify-between gap-6">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        (02) {t.kicker}
      </p>
      <div>
        <h2 className="font-display text-[clamp(3.4rem,9vw,9rem)] font-semibold leading-[0.86] tracking-[-0.05em]">
          {t.title}
          <br />
          {t.titleSecond}{" "}
          <span className="font-serif font-normal italic tracking-[-0.02em]">{t.titleAccent}</span>
        </h2>
        <p className="mt-6 max-w-[38ch] text-[15px] leading-relaxed text-muted-foreground">
          {t.lead}
        </p>
      </div>
      <p className="hidden font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground lg:block">
        {t.scroll} →
      </p>
    </div>
  );
}

function WorkOutro({ t }: { t: HomeCopy["work"] }) {
  return (
    <div className="flex h-full flex-col justify-end">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        {t.more}
      </p>
      <a
        href={socialLinks.github}
        target="_blank"
        rel="noreferrer"
        className="group mt-4 inline-flex items-end gap-3"
      >
        <span className="font-display text-[clamp(3rem,7vw,7rem)] font-semibold leading-[0.85] tracking-[-0.05em] transition-colors group-hover:text-brand">
          GitHub
        </span>
        <ArrowUpRight className="mb-2 h-10 w-10 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 lg:h-14 lg:w-14" />
      </a>
      <p className="mt-5 max-w-[34ch] text-[15px] leading-relaxed text-muted-foreground">
        {t.moreText}
      </p>
    </div>
  );
}

/* Desktop: the section pins and the work slides sideways as you scroll. */
function HorizontalWork({ lang, c }: WorkProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [active, setActive] = useState(1);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const measure = () =>
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    mass: 0.4,
  });
  const x = useTransform(smooth, (v) => -v * distance);
  const bar = useTransform(smooth, [0, 1], ["0%", "100%"]);

  const slides = allProjects.length + 2;
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const i = Math.min(
      allProjects.length,
      Math.max(1, Math.round(v * (slides - 1)))
    );
    setActive(i);
  });

  return (
    <section
      ref={sectionRef}
      className="relative hidden lg:block"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div className="sticky top-0 flex h-screen flex-col overflow-hidden">
        <motion.div
          ref={trackRef}
          style={{ x }}
          className="flex h-full w-max items-stretch pb-20 pt-28"
        >
          <div className="w-[34vw] shrink-0 pl-10 pr-16">
            <WorkIntro t={c.work} />
          </div>
          {c.projects.map((p, i) => (
            <article
              key={p.id}
              className="grid h-full w-[92vw] max-w-[1500px] shrink-0 grid-cols-[minmax(300px,0.36fr)_1fr] gap-12 overflow-hidden border-l border-border px-10"
            >
              <ProjectInfo project={p} n={i + 1} t={c.work} />
              <div className="flex flex-col justify-center">
                <Showcase id={p.id} lang={lang} />
              </div>
            </article>
          ))}
          <div className="w-[40vw] shrink-0 border-l border-border px-10">
            <WorkOutro t={c.work} />
          </div>
        </motion.div>

        <div className="absolute inset-x-10 bottom-8 flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          <span className="tabular-nums text-foreground">
            {pad(active)} / {pad(allProjects.length)}
          </span>
          <div className="relative h-px flex-1 bg-border">
            <motion.span
              style={{ width: bar }}
              className="absolute inset-y-0 left-0 bg-foreground"
            />
          </div>
          <span>{c.work.label}</span>
        </div>
      </div>
    </section>
  );
}

/* Phones and tablets: the same content, stacked. */
function StackedWork({ lang, c }: WorkProps) {
  return (
    <section className="relative px-5 py-24 sm:px-8 lg:hidden">
      <WorkIntro t={c.work} />
      <div className="mt-16 space-y-24">
        {c.projects.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <ProjectHead project={p} n={i + 1} />
            <div className="mt-8"><Showcase id={p.id} lang={lang} /></div>
            <ProjectBody project={p} t={c.work} />
          </motion.article>
        ))}
      </div>
      <div className="mt-24 border-t border-border pt-10">
        <WorkOutro t={c.work} />
      </div>
    </section>
  );
}

export function WorkSection({ lang, c }: WorkProps) {
  return (
    <div id="work" className="scroll-mt-0">
      <HorizontalWork lang={lang} c={c} />
      <StackedWork lang={lang} c={c} />
    </div>
  );
}
