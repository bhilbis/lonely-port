"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { languageLabel, type Lang, type LangPaths } from "@/lib/paths";
import { cn } from "@/lib/utils";

const names: Record<Lang, string> = { id: "Bahasa Indonesia", en: "English" };

/**
 * ID / EN pill in every page header. It links to the same page in the other
 * language, or calls `onPick` where that page has no address (the 404 page).
 */
export function LanguageSwitch({
  lang,
  to,
  onPick,
  blend = false,
  className,
}: {
  lang: Lang;
  to?: LangPaths;
  onPick?: (lang: Lang) => void;
  /** For the home header, which is white text in difference blend mode. */
  blend?: boolean;
  className?: string;
}) {
  // The root layout is shared by both languages, so tell screen readers and
  // browser translation which one this page is in.
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const item = (l: Lang) =>
    cn(
      "flex h-9 min-w-10 cursor-pointer items-center justify-center rounded-full px-2.5 uppercase transition-colors",
      blend && "h-8 min-w-9 px-2",
      l === lang
        ? blend
          ? "bg-white text-black"
          : "bg-foreground text-background"
        : !blend && "hover:text-foreground"
    );

  return (
    <div
      role="group"
      aria-label={languageLabel[lang]}
      className={cn(
        "flex shrink-0 items-center rounded-full border p-0.5 font-mono text-[11px] tracking-[0.16em]",
        blend ? "border-white/60" : "border-border",
        className
      )}
    >
      {(["id", "en"] as const).map((l) =>
        to ? (
          <Link
            key={l}
            href={to[l]}
            // Both versions share one layout, so stay at the same place.
            scroll={false}
            hrefLang={l}
            lang={l}
            aria-label={names[l]}
            aria-current={l === lang ? "page" : undefined}
            className={item(l)}
          >
            {l}
          </Link>
        ) : (
          <button
            key={l}
            type="button"
            lang={l}
            aria-label={names[l]}
            aria-pressed={l === lang}
            onClick={() => onPick?.(l)}
            className={item(l)}
          >
            {l}
          </button>
        )
      )}
    </div>
  );
}
