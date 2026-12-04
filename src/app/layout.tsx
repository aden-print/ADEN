import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Noto_Sans_JP,
  Orbitron,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { copy } from "@/config/copy";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "700", "800", "900"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

export const viewport: Viewport = {
  themeColor: "#050608",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: copy.meta.title,
  description: siteConfig.identity.bio,
  keywords: ["ADEN", "Anime", "Perú"],
  authors: [{ name: siteConfig.identity.name }],
  creator: siteConfig.identity.name,
  openGraph: {
    type: "website",
    locale: "es_PE",
    url: siteConfig.siteUrl,
    title: copy.meta.title,
    description: siteConfig.identity.bio,
    siteName: copy.meta.ogSiteName,
  },
  twitter: {
    card: "summary_large_image",
    title: copy.meta.title,
    description: siteConfig.identity.bio,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${orbitron.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${notoSansJp.variable} antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/media/bg-poster.webp" />
      </head>
      <body className="bg-void text-ice min-h-dvh flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-night focus:text-cyan focus:border focus:border-cyan focus:font-mono focus:text-xs focus:tracking-widest"
        >
          {copy.meta.skipToContent}
        </a>
        {children}
      </body>
    </html>
  );
}
