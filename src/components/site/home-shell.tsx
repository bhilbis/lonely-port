"use client";

import React, { useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { LenisProvider } from "@/lib/hooks/use-lenis-scroll";
import { homeCopy } from "@/lib/home";
import { paths, type Lang } from "@/lib/paths";
import { IntroLoader } from "./intro-loader";
import { SiteHeader } from "./site-header";
import { Hero } from "./hero";
import { WorkSection } from "./work/work-section";
import { AboutSection } from "./about-section";
import { FaqSection } from "./faq-section";
import { ContactSection } from "./contact-section";

export function HomeShell() {
  const lang: Lang = usePathname() === paths.home.id ? "id" : "en";
  const c = homeCopy[lang];
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  return (
    <LenisProvider>
      <IntroLoader c={c.intro} onDone={done} />
      <div
        lang={lang}
        className="relative min-h-screen bg-background text-foreground"
      >
        <div
          aria-hidden
          className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-40"
        />
        <SiteHeader lang={lang} c={c} />
        <main className="relative z-10">
          <Hero c={c.hero} ready={ready} />
          <WorkSection lang={lang} c={c} />
          <AboutSection c={c} />
          <FaqSection c={c.faq} />
        </main>
        <ContactSection lang={lang} c={c} />
      </div>
    </LenisProvider>
  );
}
