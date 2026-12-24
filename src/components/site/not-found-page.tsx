"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { paths, type Lang } from "@/lib/paths";
import { LanguageSwitch } from "./language-switch";

const copy = {
  en: { text: "This page does not exist, or it moved.", home: "Back to home" },
  id: { text: "Halaman ini tidak ada atau sudah dipindah.", home: "Kembali ke beranda" },
};

/** A missing address has no counterpart, so the switch only changes the words. */
export function NotFoundPage() {
  const pathname = usePathname();
  const [lang, setLang] = useState<Lang>("en");
  const t = copy[lang];

  // This page is built once for every address, so read the address after load.
  useEffect(() => {
    if (/^\/(id|jasa|studi-kasus)(\/|$)/.test(pathname)) setLang("id");
  }, [pathname]);

  return (
    <main
      lang={lang}
      className="relative flex min-h-[100svh] flex-col justify-between bg-background px-5 py-6 text-foreground sm:px-8"
    >
      <div aria-hidden className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-40" />
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
        <Link href={paths.home[lang]} className="text-foreground">
          AoiXsy®
        </Link>
        <div className="flex items-center gap-4">
          <span>Error 404</span>
          <LanguageSwitch lang={lang} onPick={setLang} />
        </div>
      </div>

      <div>
        <p className="font-display text-[clamp(7rem,34vw,30rem)] font-semibold leading-[0.8] tracking-[-0.06em]">
          4<span className="font-serif font-normal italic">0</span>4
        </p>
        <div className="mt-8 flex flex-col gap-6 border-t border-border pt-6 sm:flex-row sm:items-end sm:justify-between">
          <p className="max-w-md text-lg leading-snug">{t.text}</p>
          <Link
            href={paths.home[lang]}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-foreground px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-background transition-colors hover:bg-brand hover:text-brand-foreground"
          >
            {t.home}
          </Link>
        </div>
      </div>
    </main>
  );
}
