"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { AnimatePresence, motion } from "motion/react";
import { whatsapp } from "@/lib/data";
import { useLenis } from "@/lib/hooks/use-lenis-scroll";
import { useWibClock } from "./use-wib-clock";
import { scrollToHash } from "./scroll-to";
import { WhatsAppButton } from "./whatsapp-button";

const links = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader() {
  const lenis = useLenis();
  const time = useWibClock();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!lenis) return;
    if (open) lenis.stop();
    else lenis.start();
  }, [open, lenis]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setOpen(false);
    lenis?.start();
    scrollToHash(lenis, href);
  };

  const isDark = mounted ? resolvedTheme === "dark" : true;
  const toggleTheme = () => setTheme(isDark ? "light" : "dark");

  return (
    <>
      {/* Below lg the page scrolls straight under the header, so blur what passes behind it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-20 bg-background/85 backdrop-blur-xl [mask-image:linear-gradient(to_bottom,black_70%,transparent)] lg:hidden"
      />
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="mx-auto grid h-16 max-w-[1600px] grid-cols-[auto_1fr] items-center px-5 sm:px-8 xl:grid-cols-[1fr_auto_1fr]">
          <a
            href="#top"
            onClick={(e) => go(e, "#top")}
            className="pointer-events-auto font-display text-[15px] font-semibold tracking-tight"
          >
            AoiXsy<span className="align-super text-[9px]">®</span>
          </a>

          <p className="hidden justify-self-center font-mono text-[11px] uppercase tracking-[0.18em] xl:block">
            East Java, ID{" "}
            <span suppressHydrationWarning>{time ? `— ${time} WIB` : ""}</span>
          </p>

          <nav className="pointer-events-auto flex items-center justify-self-end gap-6">
            <ul className="hidden items-center gap-6 md:flex">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className="group relative font-mono text-[11px] uppercase tracking-[0.18em]"
                  >
                    {l.label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
              <li>
                <Link
                  href="/jasa"
                  hrefLang="id"
                  className="group relative font-mono text-[11px] uppercase tracking-[0.18em]"
                >
                  Services
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-current transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
                </Link>
              </li>
              <li>
                <a
                  href={whatsapp.link(whatsapp.messages.en)}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-current px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em]"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
              className="flex h-8 w-8 cursor-pointer items-center justify-center"
            >
              <span
                className={`block h-3.5 w-3.5 rounded-full border border-current transition-colors ${
                  isDark ? "bg-transparent" : "bg-current"
                }`}
              />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.18em] md:hidden"
            >
              Menu
            </button>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-foreground px-5 pb-8 text-background sm:px-8"
          >
            <div className="flex h-16 items-center justify-between">
              <span className="font-display text-[15px] font-semibold">AoiXsy®</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="cursor-pointer font-mono text-[11px] uppercase tracking-[0.18em]"
              >
                Close
              </button>
            </div>
            <ul className="mt-auto space-y-1">
              {[{ label: "Home", href: "#top" }, ...links].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a
                    href={l.href}
                    onClick={(e) => go(e, l.href)}
                    className="flex items-baseline gap-4 font-display text-5xl font-semibold tracking-tight min-[380px]:text-6xl"
                  >
                    <span className="font-mono text-xs opacity-50">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.39, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <Link
                  href="/jasa"
                  hrefLang="id"
                  className="flex items-baseline gap-4 font-display text-5xl font-semibold tracking-tight min-[380px]:text-6xl"
                >
                  <span className="font-mono text-xs opacity-50">05</span>
                  Services
                </Link>
              </motion.li>
            </ul>
            <WhatsAppButton
              message={whatsapp.messages.en}
              className="mt-8 self-start bg-brand text-brand-foreground"
            >
              Chat on WhatsApp
            </WhatsAppButton>
            <div className="mt-8 flex items-center justify-between border-t border-background/20 pt-5 font-mono text-[11px] uppercase tracking-[0.18em] opacity-70">
              <span suppressHydrationWarning>{time ? `${time} WIB` : "WIB"}</span>
              <Link href="/connect-withme">Socials ↗</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
