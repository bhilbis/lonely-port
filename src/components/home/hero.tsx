"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDownRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { toast } from "sonner";
import { Magnetic } from "@/components/ui/magnetic";
import { KineticText } from "@/components/ui/kinetic-text";
import { useLenis } from "@/lib/hooks/use-lenis-scroll";
import { socialLinks, techMarquee } from "@/lib/data";

const headlineWords = [
  { text: "Building", highlight: false },
  { text: "fast", highlight: false },
  { text: "web", highlight: true },
  { text: "&", highlight: false },
  { text: "mobile", highlight: true },
  { text: "software.", highlight: false },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const [copied, setCopied] = useState(false);
  const [wibTime, setWibTime] = useState<string>("");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Scroll parallax for hero content so scrolling feels alive
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  useEffect(() => {
    const updateClock = () => {
      setWibTime(
        new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date())
      );
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.error("Could not copy email");
    }
  };

  const scrollToProjects = () => {
    if (lenis) {
      lenis.scrollTo("#projects", {
        duration: 1.25,
        offset: -72,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      return;
    }
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden pt-28 pb-10 sm:pt-36"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-editorial opacity-55 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]"
      />

      {/* Main Content with subtle scroll parallax */}
      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8"
      >
        {/* Status Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-wrap items-center gap-3"
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-border/80 bg-card/60 px-3.5 py-1.5 text-xs font-medium backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-foreground/90">
              Open for freelance &amp; full-time
            </span>
          </div>

          {wibTime && (
            <div className="inline-flex items-center gap-1.5 rounded-full border border-border/60 bg-background/50 px-3 py-1.5 font-mono text-[11px] text-muted-foreground backdrop-blur-md">
              <span>East Java, ID • {wibTime} WIB</span>
            </div>
          )}
        </motion.div>

        {/* Kinetic Display Headline with Blur + Shatter Hover */}
        <h1 className="font-display max-w-5xl text-4xl font-extrabold tracking-tight leading-[1.04] sm:text-6xl md:text-7xl lg:text-[5.25rem]">
          <KineticText words={headlineWords} />
        </h1>

        {/* Direct, Authentic Intro */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid gap-8 md:grid-cols-[1.4fr_0.9fr] md:items-end"
        >
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
            I&apos;m{" "}
            <span className="font-semibold text-foreground">
              Flexsy Bilbis
            </span>{" "}
            (<span className="font-mono text-sky-400">AoiXsy</span>), a
            full-stack developer from Indonesia. I build web apps with{" "}
            <span className="text-foreground">Next.js</span> &amp;{" "}
            <span className="text-foreground">Laravel</span>, and mobile apps
            with <span className="text-foreground">Flutter</span>.
          </p>

          <div className="flex items-center gap-6 border-l border-border/80 pl-5 font-mono text-xs text-muted-foreground">
            <div>
              <p className="text-xl font-bold text-foreground">3+ yrs</p>
              <p>Coding</p>
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">BNSP</p>
              <p>Certified</p>
            </div>
            <div>
              <p className="text-xl font-bold text-foreground">Full-Stack</p>
              <p>Web &amp; Mobile</p>
            </div>
          </div>
        </motion.div>

        {/* Action Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic strength={0.22}>
            <button
              type="button"
              onClick={scrollToProjects}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background shadow-lg shadow-sky-500/10 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
          </Magnetic>

          <Magnetic strength={0.18}>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border/80 bg-card/60 px-5 py-3.5 font-mono text-xs font-medium text-foreground backdrop-blur-md transition-colors hover:border-foreground/30 hover:bg-card"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-muted-foreground" />
                  <span>{socialLinks.email}</span>
                </>
              )}
            </button>
          </Magnetic>

          <div className="ml-auto flex items-center gap-2.5">
            <Link
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-card/50 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </Link>
            <Link
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border/80 bg-card/50 text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </motion.div>

      {/* Tech Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.75 }}
        className="relative z-10 mt-16 border-y border-border/60 bg-card/30 py-4 backdrop-blur-sm"
      >
        <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8">
            {[...techMarquee, ...techMarquee].map((item, idx) => (
              <div
                key={`${item}-${idx}`}
                className="flex items-center gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground"
              >
                <span className="transition-colors hover:text-foreground">
                  {item}
                </span>
                <span className="h-1 w-1 rounded-full bg-sky-400/70" />
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
