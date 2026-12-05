import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GuideProvider } from "@/components/guide/GuideContext";
import { GuidePanel } from "@/components/guide/GuidePanel";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "@/styles/tokens.css";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: {
    default: "Erick Mwangi — Software Engineer & Technical Lead",
    template: "%s | Erick Mwangi",
  },
  description:
    "Software engineering, system design and technical team leadership. Portfolio by Erick Mwangi.",
  openGraph: {
    title: "Erick Mwangi — Software Engineer & Technical Lead",
    description:
      "I build software that works in the real world. Explore projects, architecture, and team delivery.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <GuideProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <GuidePanel />
        </GuideProvider>
        <noscript>
          <div className="container" style={{ paddingBlock: "1rem", color: "#a1a6af", fontSize: "0.875rem" }}>
            Interactive guide features require JavaScript. All portfolio pages remain directly navigable via the links above.
          </div>
        </noscript>
      </body>
    </html>
  );
}
