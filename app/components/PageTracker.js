"use client";
import { useEffect } from "react";

export default function PageTracker() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      let start = Date.now();
      const sendVisit = async () => {
        const page = window.location.pathname;
        if (page === '/admin') return; // Do not track admin page visits
        const duration = Math.round((Date.now() - start) / 1000);
        await fetch("https://beautiful-hope-production-5cfa.up.railway.app/track/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page, duration })
        });
      };
      window.addEventListener('beforeunload', sendVisit);
      return () => window.removeEventListener('beforeunload', sendVisit);
    }
  }, []);
  return null;
}
