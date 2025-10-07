"use client";
import { useEffect } from "react";

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'https://beautiful-hope-production-5cfa.up.railway.app';

export default function PageTracker() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const start = Date.now();
      let sent = false;
      const sendVisit = async () => {
        if (sent) return;
        sent = true;
        const page = window.location.pathname;
        if (page === '/admin' || page === '/admin2') return;
        const duration = Math.round((Date.now() - start) / 1000);
        await fetch(`${backendUrl}/track/visit`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page, duration })
        });
      };
      window.addEventListener('beforeunload', sendVisit);
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') sendVisit();
      });
      return () => {
        window.removeEventListener('beforeunload', sendVisit);
        document.removeEventListener('visibilitychange', sendVisit);
      };
    }
  }, []);
  return null;
}
