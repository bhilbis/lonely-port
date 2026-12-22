"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Github } from "lucide-react";
import { SectionIndex } from "@/components/ui/section-index";
import { allProjects, ProjectItem, socialLinks } from "@/lib/data";
import { TicketingDemo } from "./ticketing-demo";
import { PeripheralShowcase } from "./peripheral-showcase";

const showcases: Record<string, React.ReactNode> = {
  "ticketing-app": <TicketingDemo />,
  peripheral: <PeripheralShowcase />,
};

const ease = [0.22, 1, 0.36, 1] as const;

export function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease }}
          className="flex flex-col gap-6 border-b border-border pb-10 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <SectionIndex n="03" label="Selected work" />
            <h2 className="font-display mt-4 text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">
              Built, shipped,
              <br />
              <span className="text-brand">and clickable.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Each project below runs as a small live demo or shows real
            screens from the app. Click through them.
          </p>
        </motion.header>

        <div className="mt-16 space-y-28 sm:mt-24 sm:space-y-40">
          {allProjects.map((project, idx) => (
            <CaseStudy
              key={project.id}
              project={project}
              index={idx}
              total={allProjects.length}
              reverse={idx % 2 === 1}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease }}
          className="mt-28 sm:mt-36"
        >
          <Link
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-6 border-y border-border py-8 transition-colors hover:border-foreground/30"
          >
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                More on GitHub
              </p>
              <p className="font-display mt-2 text-2xl font-bold tracking-tight sm:text-4xl">
                github.com/bhilbis
              </p>
            </div>
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-white">
              <ArrowUpRight className="h-5 w-5" />
            </span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function CaseStudy({
  project,
  index,
  total,
  reverse,
}: {
  project: ProjectItem;
  index: number;
  total: number;
  reverse: boolean;
}) {
  const visualRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  // The device tilts up and settles as it scrolls into view.
  const { scrollYProgress } = useScroll({
    target: visualRef,
    offset: ["start end", "start 35%"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [14, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.92, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [60, 0]);

  const number = String(index + 1).padStart(2, "0");

  return (
    <article className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      {/* Text */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease }}
        className={`lg:col-span-4 lg:sticky lg:top-28 lg:self-start ${
          reverse ? "lg:order-2" : ""
        }`}
      >
        <div className="flex items-baseline justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>
            <span className="text-brand">{number}</span> / {String(total).padStart(2, "0")}
          </span>
          <span>{project.year}</span>
        </div>

        <h3 className="font-display mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">{project.subtitle}</p>

        <p className="mt-6 text-lg leading-snug text-foreground sm:text-xl">
          {project.hook}
        </p>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed">
              <span className="mt-[9px] h-px w-3 shrink-0 bg-brand" aria-hidden />
              <span className="text-foreground/85">{h}</span>
            </li>
          ))}
        </ul>

        <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-6 text-sm">
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
              Role
            </dt>
            <dd className="mt-1">{project.role}</dd>
          </div>
          <div>
            <dt className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted-foreground">
              Stack
            </dt>
            <dd className="mt-1 leading-relaxed">{project.tech.join(", ")}</dd>
          </div>
        </dl>

        {project.githubUrl && (
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-medium transition-colors hover:border-foreground/40"
          >
            <Github className="h-4 w-4" />
            Source code
            <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        )}
      </motion.div>

      {/* Showcase */}
      <div
        ref={visualRef}
        className={`lg:col-span-8 ${reverse ? "lg:order-1" : ""}`}
        style={{ perspective: 1400 }}
      >
        <motion.div
          style={
            reduceMotion
              ? undefined
              : { rotateX, scale, y, transformOrigin: "50% 100%" }
          }
        >
          {showcases[project.id]}
        </motion.div>
      </div>
    </article>
  );
}
