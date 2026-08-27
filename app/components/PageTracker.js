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
        if (!backendUrl || backendUrl === 'undefined') return;

        const url = `${backendUrl}/track/visit`;
        const body = JSON.stringify({ page, duration });

        try {
          // Prefer sendBeacon for unload/hidden state; it won't throw and is designed for analytics.
          if (typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function') {
            const blob = new Blob([body], { type: 'application/json' });
            navigator.sendBeacon(url, blob);
            return;
          }

          await fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body,
            keepalive: true,
          }).catch(() => {});
        } catch (_) {
          // Swallow tracking errors (backend down, CORS, offline) so the app doesn't crash.
        }
      };

      const onBeforeUnload = () => {
        void sendVisit();
      };

      const onVisibilityChange = () => {
        if (document.visibilityState === 'hidden') void sendVisit();
      };

      window.addEventListener('beforeunload', onBeforeUnload);
      document.addEventListener('visibilitychange', onVisibilityChange);
      return () => {
        window.removeEventListener('beforeunload', onBeforeUnload);
        document.removeEventListener('visibilitychange', onVisibilityChange);
      };
    }
  }, []);
  return null;
}
