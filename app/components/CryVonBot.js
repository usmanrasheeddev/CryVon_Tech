"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FiArrowUp, FiX } from "react-icons/fi";
import styles from "./CryVonBot.module.css";

export default function CryVonBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "model", text: "Salam ji! Daso, tuhade project vich ki madad karaan?" },
  ]);
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const launcherRef = useRef(null);
  const pendingRef = useRef(false);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, sending, open]);

  function closeChat() {
    setOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  }

  async function sendMessage(event) {
    event.preventDefault();
    const text = message.trim();
    if (!text || pendingRef.current) return;
    pendingRef.current = true;
    const history = messages.slice(-8);
    setMessage("");
    setMessages((items) => [...items, { role: "user", text }]);
    setSending(true);
    try {
      const response = await fetch("/api/cryvon-bot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
        signal: AbortSignal.timeout(30000),
      });
      const data = await response.json();
      setMessages((items) => [...items, {
        role: "model",
        text: data.reply || data.error || "Reply nahi aa saka. Dobara try karein ya team se contact karein.",
      }]);
    } catch {
      setMessages((items) => [...items, {
        role: "model", text: "Connection mein masla aa gaya. Dobara try karein ya neeche Contact team par click karein.",
      }]);
    } finally {
      pendingRef.current = false;
      setSending(false);
    }
  }

  return (
    <div className={styles.widget}>
      {open ? (
        <section id="mian-g-chat" role="dialog" aria-label="Chat with Mian g" className={styles.chat}
          onKeyDown={(event) => { if (event.key === "Escape") closeChat(); }}>
          <header className={styles.header}>
            <div><h2>Mian g</h2><p>CryVon AI assistant</p></div>
            <button type="button" onClick={closeChat} aria-label="Close chat" className={styles.close}><FiX size={20} /></button>
          </header>
          <div ref={scrollRef} className={styles.messages} role="log" aria-live="polite" aria-relevant="additions text">
            {messages.map((item, index) => (
              <div key={index} dir="auto" className={item.role === "user" ? styles.userMessage : styles.botMessage}>
                {item.text}
              </div>
            ))}
            {sending && <p className={styles.typing} role="status">Mian g is typing…</p>}
          </div>
          <footer className={styles.footer}>
            <form onSubmit={sendMessage} className={styles.composer}>
              <input ref={inputRef} aria-label="Your message" dir="auto" value={message}
                onChange={(event) => setMessage(event.target.value)} maxLength={1200}
                placeholder="Type a message…" autoComplete="off" enterKeyHint="send" />
              <button type="submit" aria-label="Send message" disabled={sending || !message.trim()}><FiArrowUp size={20} /></button>
            </form>
            <a href="/contact" className={styles.contact}>Contact team</a>
          </footer>
        </section>
      ) : (
        <button ref={launcherRef} type="button" onClick={() => setOpen(true)}
          aria-label="Open Mian g chat" aria-expanded={false} aria-controls="mian-g-chat" className={styles.launcher}>
          <Image src="/mian-g/assistant-wave.webp" alt="" width={80} height={80} sizes="80px" className={styles.mascot} />
        </button>
      )}
    </div>
  );
}
