import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Syne, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-syne",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const siteUrl = "https://aoixsy-portfolio.vercel.app";

export const metadata: Metadata = {
  title: "AoiXsy — Flexsy Bilbis | Full-Stack Software Developer",
  description:
    "Hi, I'm Flexsy Bilbis Triwibowo (AoiXsy), a full-stack software developer from Indonesia crafting fast, kinetic web and mobile experiences with Next.js, Laravel, and Flutter.",
  keywords: [
    "Flexsy Bilbis",
    "AoiXsy",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "Portfolio",
    "Indonesia",
  ],
  authors: [{ name: "Flexsy Bilbis Triwibowo" }],
  openGraph: {
    title: "AoiXsy — Flexsy Bilbis | Full-Stack Software Developer",
    description:
      "Crafting fast, kinetic web & mobile experiences with Next.js, Laravel, and Flutter.",
    url: siteUrl,
    siteName: "AoiXsy Portfolio",
    images: [
      {
        url: `${siteUrl}/image.png`,
        width: 1200,
        height: 630,
        alt: "Flexsy Bilbis Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AoiXsy — Flexsy Bilbis | Software Developer",
    description:
      "Full-stack software developer from Indonesia building modern web & mobile products.",
    images: [`${siteUrl}/image.png`],
    creator: "@Net40569629",
  },
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/Asset 2@4x.png",
    apple: "/Asset 2@4x.png",
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/Asset 2@4x.png" />
        <Script
          id="ld-json"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Flexsy Bilbis Triwibowo",
              alternateName: "AoiXsy",
              url: siteUrl,
              jobTitle: "Full-Stack Software Developer",
              sameAs: [
                "https://github.com/bhilbis",
                "https://www.linkedin.com/in/flexsy-bilbis-triwibowo/",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`antialiased ${inter.variable} ${plusJakarta.variable} ${syne.variable} ${jetbrainsMono.variable}`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
          <Toaster position="bottom-right" richColors theme="dark" />
        </ThemeProvider>
      </body>
    </html>
  );
}
