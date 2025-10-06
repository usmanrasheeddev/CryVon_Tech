"use client";
import { useEffect } from "react";

export default function UserEntryTracker() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      if (!window.sessionStorage.getItem("userEntryLogged")) {
        fetch("https://beautiful-hope-production-5cfa.up.railway.app/track/user-entry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({})
        });
        window.sessionStorage.setItem("userEntryLogged", "true");
      }
    }
  }, []);
  return null;
}