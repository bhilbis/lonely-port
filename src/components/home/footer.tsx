"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { toast } from "sonner";
import { Magnetic } from "@/components/ui/magnetic";
import { KineticText } from "@/components/ui/kinetic-text";
import { socialLinks } from "@/lib/data";

export function Footer() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      toast.success("Email copied");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Failed to copy email");
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-border/70 bg-card/30 pt-20 pb-12"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col items-start justify-between gap-8 rounded-3xl border border-border/80 bg-background/60 p-8 backdrop-blur-xl sm:p-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-xl">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-sky-400">
              Contact
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
              <KineticText
                words={[
                  { text: "Let's" },
                  { text: "work" },
                  { text: "together.", highlight: true },
                ]}
              />
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Reach out for freelance projects, collaborations, or software
              developer roles.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.22}>
              <Link
                href="/connect-withme"
                className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition-transform hover:scale-[1.02]"
              >
                <span>Get in touch</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-border/80 bg-card/70 px-5 py-3.5 font-mono text-xs font-medium text-foreground transition-colors hover:border-foreground/30"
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
          </div>
        </motion.div>

        <div className="flex flex-col items-start justify-between gap-6 border-t border-border/60 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <Image
              src="/Asset 2@4x.png"
              alt="AoiXsy Icon"
              width={20}
              height={20}
              className="h-5 w-5 object-contain"
            />
            <span className="font-display text-sm font-bold">AoiXsy</span>
            <span className="text-muted-foreground/40">•</span>
            <span className="font-mono text-xs text-muted-foreground">
              Flexsy Bilbis Triwibowo
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs text-muted-foreground">
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Linkedin className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${socialLinks.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-foreground"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Email</span>
            </a>
            <span className="font-mono text-[11px] text-muted-foreground/60">
              © 2026
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
