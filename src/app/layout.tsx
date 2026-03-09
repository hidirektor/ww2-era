import type {Metadata} from "next";
import {Cinzel, Inter, Libre_Baskerville, Source_Sans_3} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

const libreBaskerville = Libre_Baskerville({
  weight: ["400", "700"],
  variable: "--font-libre-baskerville",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "WW2 Archive — World War II Historical Research Archive",
  description:
    "A neutral, academically structured digital archive documenting World War II through verified historical sources, interactive timelines, and comprehensive research materials.",
  keywords: [
    "World War II",
    "WW2",
    "history",
    "archive",
    "military history",
    "historical research",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.mapbox.com/mapbox-gl-js/v3.0.0/mapbox-gl.css" rel="stylesheet" />
      </head>
      <body
        className={`${cinzel.variable} ${libreBaskerville.variable} ${inter.variable} ${sourceSans.variable} antialiased min-h-screen flex flex-col font-body bg-ww2-bg text-ww2-text-pri`}
      >
        <div className="archival-noise"></div>
        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
