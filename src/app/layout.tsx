import type { Metadata } from "next";
import {
  Instrument_Serif,
  Plus_Jakarta_Sans,
  IBM_Plex_Sans_Thai,
  IBM_Plex_Mono,
} from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/data/site";
import { StudioProvider } from "@/components/StudioProvider";
import { SwissGridOverlay } from "@/components/SwissGridOverlay";
import { EditorialCursor } from "@/components/EditorialCursor";
import { OpeningCurtain } from "@/components/OpeningCurtain";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const ibmPlexSansThai = IBM_Plex_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-ibm-plex-sans-thai",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.name} — Graphic Design & Visual Direction`,
  description: siteConfig.seoDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="th"
      data-theme="paper"
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${ibmPlexSansThai.variable} ${ibmPlexMono.variable}`}
    >
      <body className="bg-canvas text-ink antialiased">
        <StudioProvider>
          <OpeningCurtain />
          <SwissGridOverlay />
          <EditorialCursor />
          <div className="paper-grain-overlay" aria-hidden="true" />
          {children}
        </StudioProvider>
      </body>
    </html>
  );
}
