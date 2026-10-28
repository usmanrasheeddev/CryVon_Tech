"use client";
import { useState, useRef } from "react";
export default function CrispChat() {
  const [state, setState] = useState("idle");
  const loading = useRef(false);
  async function open() {
    if (loading.current) return;
    loading.current = true;
    setState("loading");
    try {
      const { Crisp } = await import("crisp-sdk-web");
      Crisp.configure("eb35434d-0c6f-4fd8-ab06-721919df17ad", {
        autoload: false,
      });
      Crisp.setColorTheme("blue");
      Crisp.load();
      Crisp.chat.open();
      setState("opened");
    } catch {
      setState("error");
    } finally {
      loading.current = false;
    }
  }
  return state === "opened" ? null : (
    <div className="chat-launcher">
      {state === "error" && (
        <p role="alert">
          Chat unavailable.{" "}
          <a
            href="https://wa.me/923044993095"
            target="_blank"
            rel="noopener noreferrer"
          >
            Use WhatsApp ↗
          </a>
        </p>
      )}
      <button
        onClick={open}
        disabled={state === "loading"}
        aria-label="Open support chat"
      >
        {state === "loading" ? "Loading…" : "Let’s talk ↗"}
      </button>
    </div>
  );
}
