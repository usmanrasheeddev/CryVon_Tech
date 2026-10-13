import React from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageTracker from "./components/PageTracker";
import UserEntryTracker from "./components/UserEntryTracker";
import CrispChat from "./components/CrispChat";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.cryvon.tech"),
  title: { default: "CryVon Tech | Web, Mobile App & AI Development in Gujranwala", template: "%s | CryVon Tech" },
  description: "CryVon Tech builds business websites, e-commerce stores, mobile apps, custom software and AI automation. Based in Gujranwala, Pakistan, working with teams remotely.",
  openGraph: {
    type: "website",
    siteName: "CryVon Tech",
    title: "CryVon Tech | Built for Business",
    description: "Web development, mobile apps, e-commerce and AI automation from Gujranwala, Pakistan.",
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
        <CrispChat />
  <PageTracker />
  <UserEntryTracker />
        <Navbar />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
