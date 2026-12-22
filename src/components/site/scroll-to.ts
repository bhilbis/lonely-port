"use client";

import type Lenis from "lenis";

/** Smooth-scroll to an in-page anchor, through Lenis when it is running. */
export function scrollToHash(lenis: Lenis | null, href: string) {
  if (lenis) {
    lenis.scrollTo(href === "#top" ? 0 : href, {
      duration: 1.3,
      easing: (t) => 1 - Math.pow(1 - t, 4),
    });
    return;
  }
  if (href === "#top") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
}
