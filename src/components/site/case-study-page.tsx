import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { aoivestCaseStudy, type CaseStudy, type Lang } from "@/lib/case-study";
import { visible } from "@/lib/draft";
import { Copy, OutLink, PageSection, PageShell, Rows } from "./page-shell";
import { AoivestShowcase } from "./work/aoivest-showcase";

export function caseStudyMetadata(lang: Lang): Metadata {
  const c = aoivestCaseStudy[lang];
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: c.path,
      languages: {
        id: aoivestCaseStudy.id.path,
        en: aoivestCaseStudy.en.path,
      },
    },
    openGraph: {
      title: `${c.metaTitle} — AoiXsy`,
      description: c.metaDescription,
      url: c.path,
      siteName: "AoiXsy Portfolio",
      locale: lang === "id" ? "id_ID" : "en_US",
      type: "article",
    },
  };
}

function Paragraphs({ body }: { body: CaseStudy["sections"]["problem"]["body"] }) {
  return (
    <div className="max-w-[62ch] space-y-5 text-[17px] leading-relaxed text-foreground/85">
      {body.filter(visible).map((p, i) => (
        <p key={i}>
          <Copy value={p} />
        </p>
      ))}
    </div>
  );
}

export function CaseStudyPage({ lang }: { lang: Lang }) {
  const c = aoivestCaseStudy[lang];
  const s = c.sections;

  return (
    <PageShell
      lang={lang}
      cta={c.cta}
      nav={[
        { label: lang === "id" ? "Proyek" : "Work", href: "/#work" },
        { label: lang === "id" ? "Jasa" : "Services", href: lang === "id" ? "/jasa" : "/services" },
        { label: c.otherLang.lang.toUpperCase(), href: c.otherLang.path, lang: c.otherLang.lang },
      ]}
    >
      <div className="px-5 pb-12 pt-10 sm:px-8 lg:px-10 lg:pt-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {c.kicker} · aoivest
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.7rem,8.6vw,8.4rem)] font-semibold leading-[0.9] tracking-[-0.05em]">
          {c.title[0]}
          <br />
          <span className="font-serif font-normal italic tracking-[-0.025em]">
            {c.title[1]}
          </span>
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="max-w-[54ch] text-lg leading-relaxed text-foreground/85">{c.lead}</p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <OutLink href="https://aoivest.app" className="bg-brand text-brand-foreground">
                {c.openApp}
              </OutLink>
              <Link
                href={c.otherLang.path}
                hrefLang={c.otherLang.lang}
                lang={c.otherLang.lang}
                className="border-b border-foreground/30 pb-0.5 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand"
              >
                {c.otherLang.label}
              </Link>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-border pt-5">
            {c.facts.filter((f) => visible(f.value)).map((f) => (
              <div key={f.label}>
                <dt className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                  {f.label}
                </dt>
                <dd className="mt-1.5 text-[15px] leading-snug">
                  <Copy value={f.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="px-5 pb-16 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-[1100px]">
          <AoivestShowcase lang={lang} />
        </div>
      </div>

      <PageSection label={s.problem.label} title={s.problem.title}>
        <Paragraphs body={s.problem.body} />
      </PageSection>
      <PageSection label={s.solution.label} title={s.solution.title}>
        <Paragraphs body={s.solution.body} />
      </PageSection>
      <PageSection label={s.features.label} title={s.features.title}>
        <Rows items={s.features.items} />
      </PageSection>
      <PageSection label={s.decisions.label} title={s.decisions.title}>
        <Rows items={s.decisions.items} />
      </PageSection>
      <PageSection label={s.stack.label} title={s.stack.title}>
        <Rows items={s.stack.items} />
      </PageSection>
      <PageSection label={s.result.label} title={s.result.title}>
        <Paragraphs body={s.result.body} />
      </PageSection>
    </PageShell>
  );
}
