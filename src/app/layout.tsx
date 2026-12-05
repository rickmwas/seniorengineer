import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata } from "next";
import type { ReactNode } from "react";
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
    "Backend, product engineering, security and team delivery. An evidence-led portfolio by Erick Mwangi.",
  openGraph: {
    title: "Erick Mwangi — Software Engineer & Technical Lead",
    description:
      "I build the systems behind useful software. Explore projects, architecture, and team delivery.",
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
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
