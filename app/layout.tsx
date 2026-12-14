import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SiteFrame from "./components/SiteFrame";
import PageTracker from "./components/PageTracker";
import UserEntryTracker from "./components/UserEntryTracker";
import CryVonBot from "./components/CryVonBot";
import { absoluteSiteUrl, SITE_ORIGIN } from "./lib/siteSeo";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "CryVon Tech | Web, Mobile App & AI Development", template: "%s | CryVon Tech" },
  description: "CryVon Tech builds business websites, e-commerce stores, mobile apps, custom software and AI automation. An online agency serving businesses and teams worldwide.",
  verification: { google: "nSURtdd_sdAlXLszFLmRwOw7Mf0eScH-d83jE9tYh_0" },
  openGraph: {
    type: "website",
    siteName: "CryVon Tech",
    title: "CryVon Tech | Built for Business",
    description: "Web development, mobile apps, e-commerce and AI automation for businesses worldwide.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": absoluteSiteUrl("/#organization"),
          name: "CryVon Tech",
          url: absoluteSiteUrl("/"),
          logo: absoluteSiteUrl("/cryvon-logo.svg"),
          description: "An online agency providing web development, mobile apps, e-commerce, custom software and AI automation worldwide.",
          email: "cryvoncontact@gmail.com",
          telephone: "+923044993095",
          sameAs: ["https://www.linkedin.com/company/cryvontech/"]
        }).replace(/</g, "\\u003c") }} />
        <CryVonBot />
  <PageTracker />
  <UserEntryTracker />
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
