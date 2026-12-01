import type { Metadata, Viewport } from "next";
import "./globals.css";
import { siteConfig } from "@/config/site";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0E1626",
};

export const metadata: Metadata = {
  title: "The Foundry Lane | Forged for Founders",
  description: siteConfig.description,
  keywords: [
    "personal branding for founders",
    "founder authority",
    "executive positioning",
    "venture capital branding",
    "The Foundry Lane",
  ],
  authors: [{ name: "The Foundry Lane" }],
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body
        className="font-sans bg-midnight text-ivory antialiased selection:bg-gold selection:text-midnight"
      >
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
