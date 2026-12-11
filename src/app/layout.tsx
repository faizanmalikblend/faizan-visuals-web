import type { Metadata } from "next";
import { Afacad_Flux, Instrument_Sans } from "next/font/google";
import "./globals.css";

const afacadFlux = Afacad_Flux({
  variable: "--font-afacad-flux",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "FAIZAN VISUALS — Video Editor & Creative Visual Artist",
  description:
    "Crafting engaging videos with creative storytelling, precise editing and impactful visuals. YouTube videos, Instagram Reels, YouTube Shorts, podcasts, and cinematic edits.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${afacadFlux.variable} ${instrumentSans.variable} dark`}
    >
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-dark-background text-dark-on-background font-body antialiased selection:bg-dark-primary selection:text-dark-on-primary">
        {children}
      </body>
    </html>
  );
}
