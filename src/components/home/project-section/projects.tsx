"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useScroll, useTransform } from "motion/react";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Monitor,
  Smartphone,
  X,
} from "lucide-react";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { KineticText } from "@/components/ui/kinetic-text";
import {
  allProjects,
  categories,
  ProjectItem,
  socialLinks,
} from "@/lib/data";

function ProjectMockup({ project }: { project: ProjectItem }) {
  const isMobile = project.category === "mobile";

  if (isMobile) {
    return (
      <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-gradient-to-br from-emerald-500/10 via-background to-background p-4 dark:from-emerald-950/50">
        <div className="relative w-36 rounded-2xl border border-white/15 bg-zinc-950/90 p-2.5 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.03]">
          <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/20" />
          <div className="space-y-2">
            <div className="h-14 rounded-lg bg-gradient-to-br from-emerald-500/30 to-teal-500/10 p-2">
              <div className="h-2 w-12 rounded bg-emerald-400/60" />
              <div className="mt-1.5 h-1.5 w-20 rounded bg-white/25" />
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              <div className="h-10 rounded-md border border-white/10 bg-white/5" />
              <div className="h-10 rounded-md border border-white/10 bg-white/5" />
            </div>
          </div>
        </div>
        <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-400">
          <Smartphone className="h-3 w-3" />
          Flutter
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex h-52 items-center justify-center overflow-hidden rounded-xl border border-border/70 bg-gradient-to-br from-sky-500/10 via-background to-background p-4 dark:from-sky-950/50">
      <div className="w-full max-w-[290px] rounded-xl border border-white/15 bg-zinc-950/90 p-3 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.02]">
        <div className="mb-3 flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/70" />
          <span className="h-2 w-2 rounded-full bg-amber-400/70" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
          <div className="ml-2 h-2 w-24 rounded-full bg-white/10" />
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="col-span-2 h-20 rounded-lg border border-sky-400/20 bg-sky-500/10 p-2">
            <div className="h-2 w-16 rounded bg-sky-400/70" />
            <div className="mt-2 flex items-end gap-1.5 pt-3">
              <div className="h-5 w-3 rounded-sm bg-sky-400/40" />
              <div className="h-8 w-3 rounded-sm bg-sky-400/60" />
              <div className="h-6 w-3 rounded-sm bg-sky-400/50" />
              <div className="h-10 w-3 rounded-sm bg-cyan-300/80" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-9 rounded-lg border border-white/10 bg-white/5" />
            <div className="h-9 rounded-lg border border-white/10 bg-white/5" />
          </div>
        </div>
      </div>
      <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-sky-500/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[10px] text-sky-400">
        <Monitor className="h-3 w-3" />
        Full-Stack
      </span>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<"all" | "web" | "mobile">("all");
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const listY = useTransform(scrollYProgress, [0, 1], [32, -32]);

  const filteredProjects =
    selectedCategory === "all"
      ? allProjects
      : allProjects.filter((p) => p.category === selectedCategory);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative scroll-mt-24 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              Projects
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight sm:text-5xl">
              <KineticText
                words={[
                  { text: "Selected" },
                  { text: "Work", highlight: true },
                ]}
              />
            </h2>
          </div>

          <div className="inline-flex w-fit rounded-full border border-border/80 bg-card/60 p-1 backdrop-blur-md">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? "text-background"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 -z-10 rounded-full bg-foreground"
                    />
                  )}
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Cards Grid */}
        <motion.div style={{ y: listY }} layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
              >
                <SpotlightCard className="flex h-full flex-col p-6">
                  <ProjectMockup project={project} />

                  <div className="mt-6 flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between font-mono text-xs text-muted-foreground">
                        <span>{project.subtitle}</span>
                        <span>{project.year}</span>
                      </div>

                      <h3 className="font-display mt-2 text-2xl font-bold tracking-tight">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm font-medium text-foreground/90">
                        {project.hook}
                      </p>

                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {project.description}
                      </p>
                    </div>

                    <div className="mt-6 space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-border/70 bg-background/60 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center justify-between border-t border-border/60 pt-4">
                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="group/btn inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-foreground transition-colors hover:text-sky-400"
                        >
                          <span>Details</span>
                          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                        </button>

                        {project.githubUrl && (
                          <Link
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                          >
                            <Github className="h-3.5 w-3.5" />
                            <span>Source</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GitHub Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.12 }}
          className="mt-8"
        >
          <SpotlightCard className="p-6 sm:p-7">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-lg font-bold">
                  More repositories on GitHub
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Browse source code, templates, and ongoing experiments.
                </p>
              </div>
              <Link
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border/80 bg-background/70 px-5 py-2.5 text-xs font-semibold transition-colors hover:border-foreground/30 hover:bg-foreground hover:text-background"
              >
                <Github className="h-4 w-4" />
                <span>github.com/bhilbis</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card p-6 shadow-2xl sm:p-8"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setActiveProject(null)}
                className="absolute right-5 top-5 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-border/80 bg-background/70 text-muted-foreground hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="font-mono text-xs uppercase tracking-widest text-sky-400">
                {activeProject.subtitle} • {activeProject.year}
              </span>
              <h3 className="font-display mt-2 text-2xl font-bold sm:text-3xl">
                {activeProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                Role: {activeProject.role}
              </p>

              <div className="mt-6 space-y-5 text-sm leading-relaxed">
                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Goal
                  </h4>
                  <p className="mt-1.5 text-foreground/90">
                    {activeProject.challenge}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Architecture
                  </h4>
                  <p className="mt-1.5 text-foreground/90">
                    {activeProject.architecture}
                  </p>
                </div>

                <div>
                  <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    Highlights
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {activeProject.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-foreground/90"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {activeProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-border/70 bg-background/70 px-2.5 py-1 font-mono text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {activeProject.githubUrl && (
                <div className="mt-7 flex justify-end border-t border-border/60 pt-5">
                  <Link
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background"
                  >
                    <Github className="h-4 w-4" />
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
