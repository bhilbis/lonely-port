import type { Metadata } from "next";
import Link from "next/link";
import { PageSection, PageShell, Copy, OutLink, Rows } from "@/components/site/page-shell";
import { WhatsAppButton } from "@/components/site/whatsapp-button";
import { whatsapp } from "@/lib/data";
import { visible } from "@/lib/draft";
import { faq, services, steps } from "@/lib/services";

const title = "Jasa Pembuatan Website dan Aplikasi";
const description =
  "Flexsy Bilbis membuat website usaha, aplikasi web, dan aplikasi mobile Flutter. Konsultasi langsung lewat WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/jasa" },
  openGraph: {
    title: `${title} — AoiXsy`,
    description,
    url: "/jasa",
    siteName: "AoiXsy Portfolio",
    locale: "id_ID",
    type: "website",
  },
};

export default function JasaPage() {
  return (
    <PageShell
      lang="id"
      nav={[
        { label: "Proyek", href: "/#work" },
        { label: "Studi kasus", href: "/studi-kasus/aoivest" },
      ]}
      cta={{
        title: "Ceritakan kebutuhan Anda",
        button: "Chat lewat WhatsApp",
        message: whatsapp.messages.id,
      }}
    >
      <div className="px-5 pb-16 pt-10 sm:px-8 lg:px-10 lg:pb-24 lg:pt-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          Jasa website dan aplikasi
        </p>
        <h1 className="mt-5 max-w-[15ch] text-balance font-display text-[clamp(2.7rem,8vw,7.6rem)] font-semibold leading-[0.92] tracking-[-0.05em]">
          Website dan aplikasi yang{" "}
          <span className="font-serif font-normal italic tracking-[-0.025em]">
            <span className="whitespace-nowrap">benar-benar</span> dipakai
          </span>
        </h1>
        <p className="mt-8 max-w-[54ch] text-lg leading-relaxed text-foreground/85">
          Saya Flexsy Bilbis, full-stack developer di Jawa Timur. Saya mengerjakan
          tampilan, server, dan database, jadi Anda cukup bicara dengan satu orang.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <WhatsAppButton
            message={whatsapp.messages.id}
            className="min-h-14 bg-brand px-7 text-lg text-brand-foreground"
          >
            Chat lewat WhatsApp
          </WhatsAppButton>
          <span className="font-mono text-sm text-muted-foreground">{whatsapp.display}</span>
        </div>
      </div>

      <PageSection label="Bukti kerja">
        <p className="max-w-[24ch] text-balance font-display text-[clamp(1.7rem,3.8vw,3.4rem)] font-medium leading-[1.08] tracking-[-0.035em]">
          Aplikasi keuangan dan nilai kuliah buatan saya, aoivest, sudah live dan
          bisa Anda coba hari ini.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <OutLink href="https://aoivest.app" className="border border-foreground/30">
            Buka aoivest.app
          </OutLink>
          <Link
            href="/studi-kasus/aoivest"
            className="border-b border-foreground/30 pb-0.5 text-[15px] font-medium transition-colors hover:border-brand hover:text-brand"
          >
            Baca studi kasusnya
          </Link>
        </div>
      </PageSection>

      <PageSection label="Layanan" title="Yang bisa saya kerjakan">
        <div className="border-b border-border">
          {services.map((s) => (
            <article
              key={s.name}
              className="grid gap-x-10 gap-y-5 border-t border-border py-8 lg:grid-cols-2"
            >
              <div>
                <h3 className="font-display text-[clamp(1.5rem,2.4vw,2.1rem)] font-semibold leading-tight tracking-[-0.03em]">
                  {s.name}
                </h3>
                <p className="mt-3 max-w-[44ch] text-[15px] leading-relaxed text-muted-foreground">
                  {s.forWho}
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
                <dl className="mt-6 space-y-1.5 text-[15px]">
                  <div className="flex flex-wrap gap-x-3">
                    <dt className="text-muted-foreground">Pengerjaan</dt>
                    <dd>
                      <Copy value={s.duration} />
                    </dd>
                  </div>
                  {visible(s.price) && (
                    <div className="flex flex-wrap gap-x-3">
                      <dt className="text-muted-foreground">Harga</dt>
                      <dd>
                        <Copy value={s.price} />
                      </dd>
                    </div>
                  )}
                </dl>
              </div>
            </article>
          ))}
        </div>
      </PageSection>

      <PageSection label="Cara kerja" title="Dari chat pertama sampai rilis">
        <Rows items={steps.filter((s) => visible(s.text))} />
      </PageSection>

      <PageSection label="Pertanyaan" title="Yang sering ditanyakan">
        <Rows
          items={faq
            .filter((f) => visible(f.answer))
            .map((f) => ({ name: f.question, text: f.answer }))}
        />
      </PageSection>
    </PageShell>
  );
}
