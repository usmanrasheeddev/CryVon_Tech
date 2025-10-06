"use client";
import { useEffect } from "react";

export default function PageTracker() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      const sendVisit = async () => {
        const page = window.location.pathname;
        await fetch("https://beautiful-hope-production-5cfa.up.railway.app/track/visit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ page, duration: 0 })
        });
      };
      sendVisit();
    }
  }, []);
  return null;
}
