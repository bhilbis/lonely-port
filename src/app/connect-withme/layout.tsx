import type { Metadata } from "next";
import "@/app/globals.css";
import NavDown from "@/components/connect/nav-down";

export const metadata: Metadata = {
  title: "Connect With Me",
  description:
    "Find Flexsy Bilbis (AoiXsy) on LinkedIn, Instagram (@heyflexsy) and GitHub.",
  alternates: { canonical: "/connect-withme" },
};

export default function ConnectLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div>
      <NavDown/>
      {children}
    </div>
  )
}
