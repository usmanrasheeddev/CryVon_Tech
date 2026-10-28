import React from "react";
import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageTracker from "./components/PageTracker";
import UserEntryTracker from "./components/UserEntryTracker";
import CrispChat from "./components/CrispChat";
import Engagement from "./components/Engagement";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cryvon.tech"),
  title: {
    default: "CryVon Tech | Web, Mobile App & AI Development",
    template: "%s | CryVon Tech",
  },
  description:
    "CryVon Tech builds business websites, e-commerce stores, mobile apps, custom software and AI automation. An online agency serving businesses and teams worldwide.",
  verification: { google: "nSURtdd_sdAlXLszFLmRwOw7Mf0eScH-d83jE9tYh_0" },
  openGraph: {
    type: "website",
    siteName: "CryVon Tech",
    title: "CryVon Tech | Built for Business",
    description:
      "Web development, mobile apps, e-commerce and AI automation for businesses worldwide.",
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
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "@id": "https://www.cryvon.tech/#organization",
              name: "CryVon Tech",
              url: "https://www.cryvon.tech/",
              description:
                "An online agency providing web development, mobile apps, e-commerce, custom software and AI automation worldwide.",
              email: "cryvoncontact@gmail.com",
              telephone: "+923044993095",
              sameAs: ["https://www.linkedin.com/company/cryvontech/"],
            }).replace(/</g, "\\u003c"),
          }}
        />
        <CrispChat />
        <Engagement />
        <PageTracker />
        <UserEntryTracker />
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
