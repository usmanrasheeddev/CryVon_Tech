"use client";
import { useEffect } from "react";
import { getBackendUrl } from "../lib/getBackendUrl";

const backendUrl = getBackendUrl();

export default function PageTracker() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const start = Date.now();
      let sent = false;
      const sendVisit = async () => {
        if (sent) return;
        sent = true;
  const page = window.location.pathname;
  // Skip internal admin/auth routes entirely
  if (page.startsWith('/admin') || page.startsWith('/admin2') || page.startsWith('/auth')) return;
  // Also skip if referrer came from an admin/auth page
  const ref = document.referrer ? (() => { try { return new URL(document.referrer).pathname; } catch { return ''; } })() : '';
  if (ref && (ref.startsWith('/admin') || ref.startsWith('/admin2') || ref.startsWith('/auth'))) return;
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
