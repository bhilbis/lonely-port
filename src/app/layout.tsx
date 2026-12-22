import type { Metadata, Viewport } from "next";
import {
  Bricolage_Grotesque,
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import Script from "next/script";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "sonner";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// Display face: variable weight + width, so the hero name can morph.
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--font-bricolage",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

const siteUrl = "https://aoixsy-portfolio.vercel.app";
const siteTitle = "AoiXsy — Flexsy Bilbis | Full-Stack Software Developer";
const siteDescription =
  "Hi, I'm Flexsy Bilbis Triwibowo (AoiXsy), a full-stack software developer from Indonesia crafting fast, kinetic web and mobile experiences with Next.js, Laravel, and Flutter.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s — AoiXsy",
  },
  description: siteDescription,
  applicationName: "AoiXsy Portfolio",
  keywords: [
    "Flexsy Bilbis",
    "Flexsy Bilbis Triwibowo",
    "AoiXsy",
    "heyflexsy",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js Developer",
    "Flutter Developer",
    "Portfolio",
    "Indonesia",
  ],
  authors: [{ name: "Flexsy Bilbis Triwibowo", url: siteUrl }],
  creator: "Flexsy Bilbis Triwibowo",
  publisher: "Flexsy Bilbis Triwibowo",
  category: "technology",
  // favicon.ico, icon.png, apple-icon.png, opengraph-image and twitter-image
  // live in src/app and are picked up automatically by Next.js.
  openGraph: {
    title: siteTitle,
    description:
      "Crafting fast, kinetic web & mobile experiences with Next.js, Laravel, and Flutter.",
    url: siteUrl,
    siteName: "AoiXsy Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AoiXsy — Flexsy Bilbis | Software Developer",
    description:
      "Full-stack software developer from Indonesia building modern web & mobile products.",
    creator: "@Net40569629",
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0c12" },
    { media: "(prefers-color-scheme: light)", color: "#f7f8fa" },
  ],
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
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
              image: `${siteUrl}/logo-mark.png`,
              sameAs: [
                "https://github.com/bhilbis",
                "https://www.linkedin.com/in/flexsy-bilbis-triwibowo/",
                "https://www.instagram.com/heyflexsy/",
              ],
            }),
          }}
        />
      </head>
      <body
        className={`antialiased ${inter.variable} ${bricolage.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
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
