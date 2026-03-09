import type {Metadata} from "next";
import "./globals.css";
import {ConditionalFooter, ConditionalNavbar} from "@/components/layout/ConditionalLayoutElements";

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
        <link href="https://fonts.cdnfonts.com/css/sf-pro-display" rel="stylesheet" />
      </head>
      <body
        className={`font-sans antialiased min-h-screen flex flex-col bg-ww2-bg text-ww2-text-pri`}
      >
        <div className="archival-noise"></div>
        <ConditionalNavbar />
        <main className="flex-1 relative z-10">{children}</main>
        <ConditionalFooter />
      </body>
    </html>
  );
}
