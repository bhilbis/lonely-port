"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { socialLinks, whatsapp } from "@/lib/data";
import { homeCopy } from "@/lib/home";
import { linksCopy } from "@/lib/links";
import { paths, type Lang } from "@/lib/paths";
import { LanguageSwitch } from "@/components/site/language-switch";
import { useWibClock } from "@/components/site/use-wib-clock";

export function LinksPage({ lang }: { lang: Lang }) {
  const t = linksCopy[lang];
  const home = homeCopy[lang];
  const links = [
    { label: "WhatsApp", handle: whatsapp.display, href: whatsapp.link(home.whatsapp.message), external: true },
    { label: "Instagram", handle: "@heyflexsy", href: socialLinks.instagram, external: true },
    { label: "LinkedIn", handle: "Flexsy Bilbis Triwibowo", href: socialLinks.linkedin, external: true },
    { label: "GitHub", handle: "@bhilbis", href: socialLinks.github, external: true },
    { label: "Email", handle: socialLinks.email, href: `mailto:${socialLinks.email}`, external: true },
    { label: t.services[0], handle: t.services[1], href: paths.services[lang], external: false },
    { label: t.portfolio[0], handle: t.portfolio[1], href: paths.home[lang], external: false },
    { label: t.older, handle: "flexsybilbis.vercel.app", href: "https://flexsybilbis.vercel.app/", external: true },
  ];
  const time = useWibClock();

  return (
    <div lang={lang} className="relative flex min-h-[100svh] flex-col bg-background px-5 pb-6 pt-6 text-foreground sm:px-8">
      <div aria-hidden className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-40" />

      <header className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <Link href={paths.home[lang]} className="text-foreground">
          AoiXsy®
        </Link>
        <div className="flex items-center gap-4">
          <span>{time} WIB</span>
          <LanguageSwitch lang={lang} to={paths.links} />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-end gap-4"
        >
          <Image
            src="/31.webp"
            alt={t.photo}
            width={88}
            height={88}
            priority
            className="h-16 w-16 rounded-full object-cover sm:h-20 sm:w-20"
          />
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
              {t.role}
            </p>
            <h1 className="font-display mt-1 text-[clamp(2.4rem,9vw,4.2rem)] font-semibold leading-[0.9] tracking-[-0.045em]">
              Flexsy <span className="font-serif font-normal italic tracking-[-0.02em]">Bilbis</span>
            </h1>
          </div>
        </motion.div>

        <ul className="mt-10 border-t border-border">
          {links.map((l, i) => (
            <motion.li
              key={l.label}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="border-b border-border"
            >
              {l.external ? (
                <a
                  href={l.href}
                  target={l.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noreferrer"
                  className="group flex items-center gap-4 py-4"
                >
                  <Row n={i} {...l} />
                </a>
              ) : (
                <Link href={l.href} className="group flex items-center gap-4 py-4">
                  <Row n={i} {...l} />
                </Link>
              )}
            </motion.li>
          ))}
        </ul>
      </main>

      <footer className="flex justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <span>© {new Date().getFullYear()}</span>
        <span>{home.hero.open}</span>
      </footer>
    </div>
  );
}

function Row({ n, label, handle }: { n: number; label: string; handle: string }) {
  return (
    <>
      <span className="font-mono text-[11px] text-muted-foreground">0{n + 1}</span>
      <span className="flex min-w-0 flex-1 flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <span className="font-display text-2xl font-medium tracking-[-0.03em] transition-colors group-hover:text-brand sm:text-3xl">
          {label}
        </span>
        <span className="truncate text-sm text-muted-foreground">{handle}</span>
      </span>
      <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
}
