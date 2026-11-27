import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "VamTam themes | AIFusionX",
  description:
    "Interactive VamTam themes showcase and live preview switcher featuring AIFusionX and 39 WordPress themes.",
  referrer: "origin-when-cross-origin",
  icons: {
    icon: "/images/favicon.png",
    shortcut: "/images/favicon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
