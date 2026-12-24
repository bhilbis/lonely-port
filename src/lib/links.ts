import type { Metadata } from "next";
import { pageMetadata, paths, type Lang } from "./paths";

export const linksCopy = {
  en: {
    metaTitle: "Connect With Me",
    metaDescription:
      "Find Flexsy Bilbis (AoiXsy) on WhatsApp, LinkedIn, Instagram (@heyflexsy) and GitHub.",
    role: "Full-stack developer · East Java",
    photo: "AoiXsy avatar",
    services: ["Services", "Websites & apps"],
    portfolio: ["Portfolio", "Selected work"],
    older: "Older site",
  },
  id: {
    metaTitle: "Terhubung dengan Saya",
    metaDescription:
      "Temukan Flexsy Bilbis (AoiXsy) di WhatsApp, LinkedIn, Instagram (@heyflexsy), dan GitHub.",
    role: "Full-stack developer · Jawa Timur",
    photo: "Avatar AoiXsy",
    services: ["Jasa", "Website & aplikasi"],
    portfolio: ["Portofolio", "Proyek pilihan"],
    older: "Situs lama",
  },
};

export function linksMetadata(lang: Lang): Metadata {
  return pageMetadata({
    lang,
    page: paths.links,
    title: linksCopy[lang].metaTitle,
    description: linksCopy[lang].metaDescription,
    type: "profile",
  });
}
