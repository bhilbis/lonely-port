import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { Lang } from "@/lib/case-study";
import { servicesCopy, type ServiceId } from "@/lib/services";
import { whatsapp } from "@/lib/data";
import { cn } from "@/lib/utils";
import { OutLink, PageSection, PageShell } from "./page-shell";
import { ScrollThread } from "./scroll-thread";
import { WhatsAppButton } from "./whatsapp-button";
import { AoivestShowcase } from "./work/aoivest-showcase";
import { BrowserFrame, PhoneFrame, Stage, StageControls } from "./work/frames";
import { TicketingDemo } from "./work/ticketing-demo";

export function servicesMetadata(lang: Lang): Metadata {
  const c = servicesCopy[lang];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: c.path,
      languages: {
        id: servicesCopy.id.path,
        en: servicesCopy.en.path,
      },
    },
    openGraph: {
      title: `${c.metaTitle} — AoiXsy`,
      description: c.metaDescription,
      url: c.path,
      siteName: "AoiXsy Portfolio",
      locale: lang === "id" ? "id_ID" : "en_US",
      type: "website",
    },
  };
}

const mono = "font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground";

export function ServicesPage({ lang }: { lang: Lang }) {
  const c = servicesCopy[lang];

  return (
    <PageShell
      lang={lang}
      cta={c.cta}
      nav={[
        { label: c.nav.work, href: "/#work", className: "hidden min-[440px]:block" },
        { label: c.nav.caseStudy, href: c.nav.caseStudyHref },
      ]}
      languages={{
        label: c.languageLabel,
        paths: { id: servicesCopy.id.path, en: servicesCopy.en.path },
      }}
    >
      <ScrollThread>
        <div className="px-5 pb-16 pt-10 sm:px-8 lg:px-10 lg:pb-24 lg:pt-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            {c.hero.kicker}
          </p>
          <h1 className="mt-5 max-w-[15ch] text-balance font-display text-[clamp(2.7rem,8vw,7.6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
            {c.hero.title}{" "}
            <span className="font-serif font-normal italic tracking-[-0.025em]">
              <span className="whitespace-nowrap">{c.hero.titleAccent}</span> {c.hero.titleEnd}
            </span>
          </h1>
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="max-w-[54ch] text-lg leading-relaxed text-foreground/85">{c.hero.lead}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <WhatsAppButton
                  message={c.cta.message}
                  className="min-h-14 bg-brand px-7 text-lg text-brand-foreground"
                >
                  {c.hero.button}
                </WhatsAppButton>
                <a
                  href="#prices"
                  className="border-b border-foreground/30 py-2 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand"
                >
                  {c.hero.pricesLink}
                </a>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-border pt-5">
              {c.hero.facts.map((f) => (
                <div key={f.label}>
                  <dt className={mono}>{f.label}</dt>
                  <dd className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] sm:text-2xl">
                    {f.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <PageSection id="needs" label={c.needs.label} title={c.needs.title}>
          <div className="border-b border-border">
            <div aria-hidden className={cn("hidden grid-cols-2 gap-x-10 pb-3 lg:grid", mono)}>
              <span>{c.needs.from}</span>
              <span>{c.needs.to}</span>
            </div>
            {c.needs.items.map((n) => (
              <div key={n.from} className="grid gap-x-10 gap-y-3 border-t border-border py-6 lg:grid-cols-2">
                <p className="max-w-[44ch] text-[15px] leading-relaxed text-muted-foreground">{n.from}</p>
                <p className="max-w-[40ch] text-lg font-medium leading-snug tracking-tight">{n.to}</p>
              </div>
            ))}
          </div>
        </PageSection>

        <PageSection id="services" label={c.services.label} title={c.services.title}>
          <div className="space-y-20 lg:space-y-28">
            {c.services.items.map((s) => (
              <article key={s.id}>
                <Example id={s.id} note={s.note} lang={lang} />
                <div className="mt-6 grid gap-x-10 gap-y-6 lg:grid-cols-2">
                  <div>
                    <h3
                      data-thread-node
                      className="font-display text-[clamp(1.6rem,2.6vw,2.3rem)] font-semibold leading-tight tracking-[-0.03em]"
                    >
                      {s.name}
                    </h3>
                    <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-muted-foreground">
                      {s.forWho}
                    </p>
                    <p className="mt-5 text-lg font-medium tracking-tight">
                      {s.from}
                      <span className="text-muted-foreground"> · {s.time}</span>
                    </p>
                  </div>
                  <div>
                    <ul className="space-y-2.5 text-[15px] leading-snug">
                      {s.includes.map((x) => (
                        <li key={x} className="flex gap-3">
                          <span aria-hidden className="mt-[0.6em] h-px w-4 shrink-0 bg-brand" />
                          {x}
                        </li>
                      ))}
                    </ul>
                    <WhatsAppButton
                      message={s.message}
                      className="mt-6 border border-foreground/30 hover:border-brand"
                    >
                      {c.services.ask}
                    </WhatsAppButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </PageSection>

        <PageSection id="work" label={c.proof.label}>
          <p
            data-thread-node
            className="max-w-[26ch] text-balance font-display text-[clamp(1.7rem,3.8vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.035em]"
          >
            {c.proof.title}
          </p>
          <div className="mb-10 mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <OutLink href="https://aoivest.app" className="border border-foreground/30">
              {c.proof.openApp}
            </OutLink>
            <Link
              href={c.nav.caseStudyHref}
              className="border-b border-foreground/30 py-2 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand"
            >
              {c.proof.readCase}
            </Link>
          </div>
          <AoivestShowcase lang={lang} />
        </PageSection>

        <PageSection id="prices" label={c.prices.label} title={c.prices.title}>
          <ul className="grid gap-x-10 border-b border-border sm:grid-cols-2">
            {c.prices.items.map((p) => (
              <li key={p.name} className="border-t border-border py-8">
                <h3 className="text-lg font-medium leading-snug tracking-tight">{p.name}</h3>
                <p className="mt-4 flex items-baseline gap-2.5">
                  <span className="text-[15px] text-muted-foreground">{c.prices.from}</span>
                  <span className="font-display text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-none tracking-[-0.04em]">
                    {p.price}
                  </span>
                </p>
                <p className="mt-4 max-w-[42ch] text-[15px] leading-relaxed text-foreground/85">{p.text}</p>
                <dl className="mt-6 space-y-4 text-[15px] leading-snug">
                  {(["time", "payment", "care"] as const).map((k) => (
                    <div key={k}>
                      <dt className={mono}>{c.prices.rows[k]}</dt>
                      <dd className="mt-1 max-w-[42ch]">{p[k]}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
          <p className={cn("mt-10 leading-relaxed", mono)}>{c.prices.everyLabel}</p>
          <dl className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-3">
            {c.prices.every.map((e) => (
              <div key={e.name}>
                <dt className="font-medium">{e.name}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">{e.text}</dd>
              </div>
            ))}
          </dl>
        </PageSection>

        <PageSection id="process" label={c.process.label} title={c.process.title}>
          <ol className="border-b border-border">
            {c.process.steps.map((s, i) => (
              <li key={s.name} className="grid gap-x-10 gap-y-4 border-t border-border py-7 lg:grid-cols-[1fr_minmax(0,0.6fr)]">
                <div>
                  <h3
                    data-thread-node
                    className="flex items-baseline gap-4 font-display text-[clamp(1.4rem,2.2vw,1.9rem)] font-semibold leading-tight tracking-[-0.03em]"
                  >
                    <span className="font-mono text-[11px] font-normal tracking-normal text-muted-foreground">
                      {i + 1}
                    </span>
                    {s.name}
                  </h3>
                  <p className="mt-2.5 max-w-[52ch] text-[15px] leading-relaxed text-muted-foreground">{s.text}</p>
                </div>
                <div className="lg:pt-2">
                  <p className={mono}>{c.process.you}</p>
                  <p className="mt-1.5 text-[15px] leading-snug">{s.you}</p>
                </div>
              </li>
            ))}
          </ol>
        </PageSection>

        <PageSection id="faq" label={c.faq.label} title={c.faq.title}>
          <div className="border-b border-border">
            {c.faq.items.map((f, i) => (
              <details key={f.question} open={i === 0} className="group/faq border-t border-border">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium leading-snug tracking-tight transition-colors hover:text-brand sm:text-xl [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <span aria-hidden className="relative h-3 w-3 shrink-0">
                    <span className="absolute inset-x-0 top-1/2 h-px bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-px bg-current group-open/faq:hidden" />
                  </span>
                </summary>
                <p className="max-w-[62ch] pb-6 text-[15px] leading-relaxed text-muted-foreground">{f.answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-8 font-mono text-sm text-muted-foreground">WhatsApp {whatsapp.display}</p>
        </PageSection>
      </ScrollThread>
    </PageShell>
  );
}

const alt = {
  id: {
    site: "Halaman depan portofolio aoixsy.tech di komputer",
    phone: "Halaman depan portofolio aoixsy.tech di ponsel",
    screens: { welcome: "layar pembuka", home: "layar utama", detail: "halaman produk" },
  },
  en: {
    site: "The aoixsy.tech portfolio home page on a computer",
    phone: "The aoixsy.tech portfolio home page on a phone",
    screens: { welcome: "welcome screen", home: "home screen", detail: "product page" },
  },
};

/** A real project of mine for each service, on the same stage as the home page. */
function Example({ id, note, lang }: { id: ServiceId; note: string; lang: Lang }) {
  if (id === "webapp") return <TicketingDemo lang={lang} note={note} />;

  const t = alt[lang];
  return (
    <div>
      <Stage>
        {id === "website" ? (
          <>
            <BrowserFrame
              url="www.aoixsy.tech"
              className="absolute left-[6%] top-1/2 aspect-[16/10.6] w-[108%] -translate-y-1/2 sm:left-[7%] sm:w-[78%]"
            >
              <Image src="/projects/portfolio/home-wide.webp" alt={t.site} fill sizes="(max-width: 640px) 100vw, 60vw" className="object-cover object-top" />
            </BrowserFrame>
            <PhoneFrame
              src="/projects/portfolio/home-phone.webp"
              alt={t.phone}
              className="absolute bottom-[7%] right-[7%] h-[52%] sm:h-[74%]"
            />
          </>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center gap-[4%]">
            {(["welcome", "home", "detail"] as const).map((s, i) => (
              <PhoneFrame
                key={s}
                src={`/projects/peripheral/${s}.webp`}
                alt={`Peripheral, ${t.screens[s]}`}
                className={cn("h-[78%] sm:h-[84%]", i === 0 && "hidden sm:block")}
              />
            ))}
          </div>
        )}
      </Stage>
      <StageControls note={note}>{null}</StageControls>
    </div>
  );
}
