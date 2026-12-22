"use client";

import React, { useCallback, useState } from "react";
import { LenisProvider } from "@/lib/hooks/use-lenis-scroll";
import { IntroLoader } from "./intro-loader";
import { SiteHeader } from "./site-header";
import { Hero } from "./hero";
import { WorkSection } from "./work/work-section";
import { AboutSection } from "./about-section";
import { FaqSection } from "./faq-section";
import { ContactSection } from "./contact-section";

export function HomeShell() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  return (
    <LenisProvider>
      <IntroLoader onDone={done} />
      <div className="relative min-h-screen bg-background text-foreground">
        <div
          aria-hidden
          className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-40"
        />
        <SiteHeader />
        <main className="relative z-10">
          <Hero ready={ready} />
          <WorkSection />
          <AboutSection />
          <FaqSection />
        </main>
        <ContactSection />
      </div>
    </LenisProvider>
  );
}
