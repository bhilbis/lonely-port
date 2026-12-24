import { MetadataRoute } from "next";
import { paths } from "@/lib/paths";

const siteUrl = "https://www.aoixsy.tech";

/** Every page in both languages, each pointing at its counterpart. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(paths).flatMap((page) =>
    (["en", "id"] as const).map((lang) => ({
      url: new URL(page[lang], siteUrl).href,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: page === paths.home ? 1 : 0.8,
      alternates: {
        languages: {
          en: new URL(page.en, siteUrl).href,
          id: new URL(page.id, siteUrl).href,
        },
      },
    }))
  );
}
