import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { socialLinks, whatsapp } from "@/lib/data";
import { isTodo, showDrafts, type Todo } from "@/lib/draft";
import { cn } from "@/lib/utils";
import { WhatsAppButton } from "./whatsapp-button";

/** Frame for the text pages: small header, content, blue contact footer. */
export function PageShell({
  lang,
  nav,
  cta,
  children,
}: {
  lang: "id" | "en";
  nav: { label: string; href: string; lang?: string }[];
  cta: { title: string; button: string; message: string };
  children: React.ReactNode;
}) {
  return (
    <div lang={lang} className="relative min-h-screen bg-background text-foreground">
      <div aria-hidden className="bg-noise pointer-events-none fixed inset-0 z-30 opacity-40" />

      <header className="flex h-16 items-center justify-between gap-4 px-5 font-mono text-[11px] uppercase tracking-[0.16em] sm:px-8 lg:px-10">
        <Link href="/" className="font-display text-[15px] font-semibold normal-case tracking-tight">
          AoiXsy<span className="align-super text-[9px]">®</span>
        </Link>
        <nav className="flex items-center gap-4 text-muted-foreground sm:gap-7">
          {nav.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              hrefLang={l.lang}
              className="py-3 transition-colors hover:text-foreground"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="relative z-10">{children}</main>

      <footer className="bg-brand px-5 pb-8 pt-16 text-brand-foreground sm:px-8 lg:px-10 lg:pt-24">
        <h2 className="max-w-[18ch] text-balance font-display text-[clamp(2.2rem,5.6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          {cta.title}
        </h2>
        <WhatsAppButton
          message={cta.message}
          className="mt-9 min-h-14 bg-brand-foreground px-7 text-lg text-brand sm:min-h-16 sm:px-9 sm:text-2xl"
        >
          {cta.button}
        </WhatsAppButton>
        <div className="mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-current/20 pt-5 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span>© {new Date().getFullYear()} Flexsy Bilbis Triwibowo</span>
          <a href={`mailto:${socialLinks.email}`} className="normal-case tracking-normal">
            {socialLinks.email}
          </a>
          <span>{whatsapp.display}</span>
        </div>
      </footer>
    </div>
  );
}

/** Two-column row with the section label on the left, as on the home page. */
export function PageSection({
  label,
  title,
  children,
}: {
  label: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="px-5 sm:px-8 lg:px-10">
      <div className="grid gap-6 border-t border-border py-14 md:grid-cols-[minmax(160px,0.3fr)_1fr] md:gap-10 lg:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {label}
        </p>
        <div className="min-w-0">
          {title && (
            <h2 className="mb-8 max-w-[22ch] text-balance font-display text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-none tracking-[-0.04em]">
              {title}
            </h2>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}

/** Text, or a highlighted [ISI] mark on previews. Nothing on the live site. */
export function Copy({ value }: { value: string | Todo }) {
  if (!isTodo(value)) return <>{value}</>;
  if (!showDrafts) return null;
  return (
    <mark className="rounded bg-amber-300 px-1.5 py-0.5 text-zinc-950 [box-decoration-break:clone]">
      [ISI] {value.todo}
    </mark>
  );
}

/** Name on the left, explanation on the right, divided by thin rules. */
export function Rows({ items }: { items: { name: string; text: string | Todo }[] }) {
  return (
    <dl className="border-b border-border">
      {items.map((it) => (
        <div
          key={it.name}
          className="grid gap-x-8 gap-y-1.5 border-t border-border py-5 lg:grid-cols-[minmax(0,0.42fr)_1fr]"
        >
          <dt className="text-lg font-medium leading-snug tracking-tight">{it.name}</dt>
          <dd className="max-w-[62ch] text-[15px] leading-relaxed text-muted-foreground">
            <Copy value={it.text} />
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function OutLink({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        "group inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[15px] font-medium",
        className
      )}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
