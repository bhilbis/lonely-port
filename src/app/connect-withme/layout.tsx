import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "Connect With Me",
  description:
    "Find Flexsy Bilbis (AoiXsy) on LinkedIn, Instagram (@heyflexsy) and GitHub.",
  alternates: { canonical: "/connect-withme" },
  openGraph: {
    title: "Connect With Me — AoiXsy",
    description:
      "Find Flexsy Bilbis (AoiXsy) on LinkedIn, Instagram (@heyflexsy) and GitHub.",
    url: "/connect-withme",
    siteName: "AoiXsy Portfolio",
    locale: "en_US",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect With Me — AoiXsy",
    description:
      "Find Flexsy Bilbis (AoiXsy) on LinkedIn, Instagram (@heyflexsy) and GitHub.",
  },
};

export default function ConnectLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
