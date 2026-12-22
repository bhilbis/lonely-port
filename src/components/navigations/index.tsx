"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";
import { useLenis } from "@/lib/hooks/use-lenis-scroll";

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Capabilities", href: "#capabilities" },
  { name: "Projects", href: "#projects" },
  { name: "FAQ", href: "#faq" },
];

export function NavBar() {
  const pathname = usePathname();
  const isCustomPage = pathname?.startsWith("/connect-withme");
  const { theme, setTheme } = useTheme();
  const lenis = useLenis();

  const [mounted, setMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    setMounted(true);
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active section as user scrolls
  useEffect(() => {
    const sections = navLinks
      .map((item) => document.querySelector(item.href))
      .filter((el): el is Element => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  if (isCustomPage) return null;

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    setActiveSection(href);

    if (lenis) {
      lenis.scrollTo(href, {
        duration: 1.25,
        offset: href === "#top" ? 0 : -72,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400"
      />

      <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-4 sm:px-6">
        <motion.nav
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`mx-auto flex items-center justify-between rounded-full border transition-all duration-500 ${
            scrolled
              ? "max-w-3xl border-border/80 bg-background/80 px-4 py-2 shadow-lg shadow-black/10 backdrop-blur-xl dark:border-white/12 dark:bg-zinc-950/75 dark:shadow-black/45"
              : "max-w-6xl border-transparent bg-transparent px-2 py-2.5"
          }`}
        >
          {/* Brand */}
          <a
            href="#top"
            onClick={(e) => handleAnchorClick(e, "#top")}
            className="group flex items-center gap-2.5 rounded-full px-2 py-1"
          >
            <Image
              src="/Asset 2@4x.png"
              alt="AoiXsy Icon"
              width={24}
              height={24}
              className="h-6 w-6 object-contain transition-transform duration-300 group-hover:scale-110"
              priority
            />
            <span className="font-display text-base font-bold tracking-tight">
              AoiXsy
            </span>
          </a>

          {/* Desktop Links with animated active pill */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href)}
                  className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className="absolute inset-0 -z-10 rounded-full bg-foreground/10"
                    />
                  )}
                  {item.name}
                </a>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {mounted && (
              <button
                type="button"
                aria-label="Toggle theme"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border/70 bg-card/60 text-muted-foreground transition-colors hover:border-foreground/25 hover:text-foreground"
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4" />
                ) : (
                  <Moon className="h-4 w-4" />
                )}
              </button>
            )}

            <div className="hidden sm:block">
              <Magnetic strength={0.2}>
                <Link
                  href="/connect-withme"
                  className="group inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-xs font-semibold tracking-wide text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </Magnetic>
            </div>

            {/* Mobile menu button */}
            <button
              type="button"
              aria-label="Toggle navigation menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-card/60 text-foreground md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </motion.nav>

        {/* Mobile Dropdown */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mx-auto mt-2 max-w-md rounded-2xl border border-border/80 bg-background/95 p-4 shadow-xl backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleAnchorClick(e, item.href)}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === item.href
                        ? "bg-foreground/10 text-foreground"
                        : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground"
                    }`}
                  >
                    {item.name}
                  </a>
                ))}
                <Link
                  href="/connect-withme"
                  onClick={() => setMobileOpen(false)}
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-foreground px-4 py-2.5 text-sm font-semibold text-background"
                >
                  <span>Contact</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
