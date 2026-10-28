"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackEvent } from "../lib/analytics";
export default function Engagement() {
  const path = usePathname();
  useEffect(() => {
    if (path.startsWith("/admin")) return;
    trackEvent("page_view");
    const click = (e) => {
      const el = e.target.closest?.("[data-track]");
      if (el) trackEvent(el.dataset.track, el.dataset.detail || "");
    };
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [path]);
  return null;
}
