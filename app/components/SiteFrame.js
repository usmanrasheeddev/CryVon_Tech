"use client";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function SiteFrame({ children }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/chat-admin")) return children;
  return <><Navbar /><main className="pt-16">{children}</main><Footer /></>;
}
