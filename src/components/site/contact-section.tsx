"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { toast } from "sonner";
import { socialLinks } from "@/lib/data";
import type { HomeCopy } from "@/lib/home";
import { paths, type Lang } from "@/lib/paths";
import { useLenis } from "@/lib/hooks/use-lenis-scroll";
import { useWibClock } from "./use-wib-clock";
import { scrollToHash } from "./scroll-to";
import { WhatsAppButton } from "./whatsapp-button";

const socials = [
  { label: "GitHub", href: socialLinks.github },
  { label: "LinkedIn", href: socialLinks.linkedin },
  { label: "Instagram", href: socialLinks.instagram },
];

export function ContactSection({ lang, c }: { lang: Lang; c: HomeCopy }) {
  const t = c.contact;
  const lenis = useLenis();
  const time = useWibClock();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(socialLinks.email);
      setCopied(true);
      toast.success(t.copyDone);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(`${t.copyFailed} ${socialLinks.email}`);
    }
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden bg-brand text-brand-foreground"
    >
      <div className="flex items-baseline justify-between px-5 pt-8 font-mono text-[11px] uppercase tracking-[0.16em] opacity-80 sm:px-8 lg:px-10">
        <span>(05) {t.kicker}</span>
        <span className="hidden sm:inline">{t.openFor}</span>
      </div>

      {/* giant moving line */}
      <div className="mt-10 overflow-hidden whitespace-nowrap sm:mt-14" aria-hidden>
        <div className="marquee-track flex w-max">
          {[0, 1].map((k) => (
            <span
              key={k}
              className="font-display pr-[0.3em] text-[clamp(4rem,13vw,13rem)] font-semibold leading-[0.95] tracking-[-0.05em]"
            >
              {t.phrase} <span className="font-serif font-normal italic">{t.phraseAccent}</span> —{" "}
              {t.phrase} <span className="font-serif font-normal italic">{t.phraseAccent}</span> —{" "}
            </span>
          ))}
        </div>
      </div>
      <h2 className="sr-only">
        {t.phrase} {t.phraseAccent}
      </h2>

      <div className="grid gap-12 px-5 pb-10 pt-12 sm:px-8 lg:grid-cols-[1.4fr_1fr] lg:px-10 lg:pt-20">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
            {t.direct}
          </p>
          <WhatsAppButton
            message={c.whatsapp.message}
            className="mt-4 min-h-14 bg-brand-foreground px-7 text-lg text-brand sm:min-h-16 sm:px-9 sm:text-2xl"
          >
            {c.whatsapp.button}
          </WhatsAppButton>
          <p className="mt-10 font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
            {t.email}
          </p>
          <a
            href={`mailto:${socialLinks.email}`}
            className="group mt-3 inline-flex items-start gap-2 break-all font-display text-[clamp(1.35rem,2.6vw,2.3rem)] font-medium leading-none tracking-[-0.03em]"
          >
            <span className="border-b-2 border-current/40 pb-1 transition-colors group-hover:border-current">
              {socialLinks.email}
            </span>
            <ArrowUpRight className="h-6 w-6 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:h-8 sm:w-8" />
          </a>
          <div className="mt-6">
            <button
              type="button"
              onClick={copy}
              className="cursor-pointer rounded-full border border-current/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:bg-brand-foreground hover:text-brand"
            >
              {copied ? t.copied : t.copy}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 self-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
              {t.elsewhere}
            </p>
            <ul className="mt-3 space-y-1.5">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-1 text-lg font-medium"
                  >
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                      {s.label}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href={paths.links[lang]}
                  className="group inline-flex items-center gap-1 text-lg font-medium"
                >
                  <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-300 group-hover:bg-[length:100%_1px]">
                    {t.allLinks}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] opacity-70">
              {t.localTime}
            </p>
            <p className="mt-3 text-lg font-medium tabular-nums">{time} WIB</p>
            <p className="text-sm opacity-70">{t.place}</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-current/20 px-5 py-5 font-mono text-[11px] uppercase tracking-[0.14em] sm:px-8 lg:px-10">
        <div className="flex items-center gap-3">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand-foreground">
            <Image
              src="/logo-mark.png"
              alt=""
              width={20}
              height={20}
              className="h-5 w-5"
            />
          </span>
          <span>© {new Date().getFullYear()} Flexsy Bilbis<span className="hidden sm:inline"> Triwibowo</span></span>
        </div>
        <button
          type="button"
          onClick={() => scrollToHash(lenis, "#top")}
          className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap"
        >
          {t.top}
          <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
        </button>
      </div>
    </footer>
  );
}
