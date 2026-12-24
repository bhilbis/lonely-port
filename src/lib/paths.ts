import type { Metadata } from "next";

export type Lang = "id" | "en";
export type LangPaths = Record<Lang, string>;

/** Every page and its counterpart in the other language. */
export const paths = {
  home: { en: "/", id: "/id" },
  links: { en: "/connect-withme", id: "/id/connect-withme" },
  services: { en: "/services", id: "/jasa" },
  caseStudy: { en: "/case-study/aoivest", id: "/studi-kasus/aoivest" },
} satisfies Record<string, LangPaths>;

export const workHref = (lang: Lang) => `${paths.home[lang]}#work`;

export const languageLabel: Record<Lang, string> = {
  id: "Pilih bahasa",
  en: "Choose a language",
};

/** Title, share card and the links between the two languages, for one page. */
export function pageMetadata({
  lang,
  page,
  title,
  absoluteTitle = false,
  description,
  type = "website",
}: {
  lang: Lang;
  page: LangPaths;
  title: string;
  /** Use the title as it is, without " — AoiXsy" after it. */
  absoluteTitle?: boolean;
  description: string;
  type?: "website" | "article" | "profile";
}): Metadata {
  const shareTitle = absoluteTitle ? title : `${title} — AoiXsy`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical: page[lang],
      languages: { id: page.id, en: page.en, "x-default": page.en },
    },
    openGraph: {
      title: shareTitle,
      description,
      url: page[lang],
      siteName: "AoiXsy Portfolio",
      locale: lang === "id" ? "id_ID" : "en_US",
      type,
      images: ["/opengraph-image"],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description,
      images: ["/twitter-image"],
    },
  };
}
