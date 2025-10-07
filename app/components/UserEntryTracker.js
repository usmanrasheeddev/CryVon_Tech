"use client";
import { useEffect } from "react";

export default function UserEntryTracker() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!window.sessionStorage.getItem("userEntryLogged")) {
        // Generate a unique sessionId for this session
        const sessionId = window.sessionStorage.getItem("sessionId") || Math.random().toString(36).substr(2, 12);
        window.sessionStorage.setItem("sessionId", sessionId);
        fetch("https://beautiful-hope-production-5cfa.up.railway.app/track/user-entry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sessionId })
        });
        window.sessionStorage.setItem("userEntryLogged", "true");
      }
    }
  }, []);
  return null;
}